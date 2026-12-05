import { env } from '../config/env.js';
import { githubConfig } from '../config/github.js';

const GITHUB_API = 'https://api.github.com';

const cache = {
  profile: { data: null, fetchedAt: 0 },
  allowedRepos: { data: null, fetchedAt: 0 },
};

function sanitizeText(value, maxLen = 400) {
  if (!value || typeof value !== 'string') return '';
  return [...value]
    .map((ch) => (ch.charCodeAt(0) < 32 || ch.charCodeAt(0) === 127 ? ' ' : ch))
    .join('')
    .trim()
    .slice(0, maxLen);
}

function sanitizeUrl(value) {
  if (!value || typeof value !== 'string') return '';
  const trimmed = value.trim();
  try {
    const parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

function buildHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'julie-kumari-portfolio',
  };
  if (env.githubToken) {
    headers.Authorization = `Bearer ${env.githubToken}`;
  }
  return headers;
}

async function fetchGitHubJson(endpoint) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);
  try {
    const res = await fetch(`${GITHUB_API}${endpoint}`, {
      headers: buildHeaders(),
      signal: controller.signal,
    });
    if (!res.ok) {
      const err = new Error(`GitHub API responded with ${res.status}`);
      err.status = res.status;
      throw err;
    }
    return await res.json();
  } finally {
    clearTimeout(timeout);
  }
}

function extractSetupSnippet(readmeText) {
  if (!readmeText) return '';
  const match = readmeText.match(/```(?:bash|sh|shell)?\n([\s\S]*?(?:npm|git clone|yarn|pnpm)[\s\S]*?)```/i);
  return match ? match[1].trim().slice(0, 600) : '';
}

export async function getGitHubProfile() {
  const now = Date.now();
  if (cache.profile.data && now - cache.profile.fetchedAt < githubConfig.cacheTtlMs) {
    return { ...cache.profile.data, cached: true, fallback: false };
  }

  try {
    const data = await fetchGitHubJson(`/users/${githubConfig.username}`);
    const profile = {
      login: sanitizeText(data.login, 60),
      name: sanitizeText(data.name, 100) || 'Julie Kumari',
      avatarUrl: sanitizeUrl(data.avatar_url),
      bio: sanitizeText(data.bio, 300),
      followers: Number(data.followers) || 0,
      following: Number(data.following) || 0,
      publicRepos: Number(data.public_repos) || 0,
      htmlUrl: sanitizeUrl(data.html_url) || `https://github.com/${githubConfig.username}`,
    };
    cache.profile = { data: profile, fetchedAt: now };
    return { ...profile, cached: false, fallback: false };
  } catch (err) {
    console.warn('[GitHub] Profile fetch failed, using fallback:', err.message);
    if (cache.profile.data) {
      return { ...cache.profile.data, cached: true, stale: true, fallback: false };
    }
    return {
      login: githubConfig.username,
      name: 'Julie Kumari',
      avatarUrl: '',
      bio: 'Full Stack Developer (MERN) | B.Tech CSE Student',
      followers: 0,
      following: 0,
      publicRepos: 0,
      htmlUrl: `https://github.com/${githubConfig.username}`,
      fallback: true,
    };
  }
}

/**
 * Fetches live GitHub metadata ONLY for the 3 allow-listed CV repositories.
 */
export async function getAllowListedRepos() {
  const now = Date.now();
  if (cache.allowedRepos.data && now - cache.allowedRepos.fetchedAt < githubConfig.cacheTtlMs) {
    return { reposBySlug: cache.allowedRepos.data, cached: true, fallback: false };
  }

  try {
    const entries = Object.entries(githubConfig.allowedRepos);
    const results = await Promise.all(
      entries.map(async ([slug, repoName]) => {
        const repoData = await fetchGitHubJson(`/repos/${githubConfig.username}/${repoName}`);
        let languages = {};
        try {
          languages = await fetchGitHubJson(
            `/repos/${githubConfig.username}/${repoName}/languages`
          );
        } catch {
          if (repoData.language) languages = { [repoData.language]: 100 };
        }

        let setupSnippet = '';
        try {
          const readmeData = await fetchGitHubJson(
            `/repos/${githubConfig.username}/${repoName}/readme`
          );
          if (readmeData?.content) {
            const decoded = Buffer.from(readmeData.content, 'base64').toString('utf8');
            setupSnippet = extractSetupSnippet(decoded);
          }
        } catch {
          // README may not exist or be empty
        }

        return [
          slug,
          {
            name: sanitizeText(repoData.name, 100),
            htmlUrl: sanitizeUrl(repoData.html_url),
            homepage: sanitizeUrl(repoData.homepage),
            stars: Number(repoData.stargazers_count) || 0,
            forks: Number(repoData.forks_count) || 0,
            pushedAt: repoData.pushed_at || repoData.updated_at || null,
            languages,
            setupSnippet,
            socialPreviewUrl: `https://opengraph.githubassets.com/1/${githubConfig.username}/${encodeURIComponent(repoName)}`,
          },
        ];
      })
    );

    const reposBySlug = Object.fromEntries(results);
    cache.allowedRepos = { data: reposBySlug, fetchedAt: now };
    return { reposBySlug, cached: false, fallback: false };
  } catch (err) {
    console.warn('[GitHub] Allow-listed repos fetch failed, using fallback:', err.message);
    if (cache.allowedRepos.data) {
      return { reposBySlug: cache.allowedRepos.data, cached: true, stale: true, fallback: false };
    }
    return { reposBySlug: {}, cached: false, fallback: true };
  }
}

/**
 * Merges live GitHub data strictly into the 3 curated CV projects.
 * Never appends extra non-CV repositories.
 */
export async function getMergedProjects(dbProjects = []) {
  const { reposBySlug, fallback } = await getAllowListedRepos();

  const merged = dbProjects
    .filter((doc) => Object.keys(githubConfig.allowedRepos).includes(doc.slug))
    .map((projDoc) => {
      const proj = typeof projDoc.toObject === 'function' ? projDoc.toObject() : { ...projDoc };
      const live = reposBySlug[proj.slug];
      if (!live) {
        return {
          ...proj,
          stars: 0,
          forks: 0,
          pushedAt: null,
          languages: {},
          isLiveGitHub: false,
        };
      }

      return {
        ...proj,
        githubUrl: proj.githubUrl || live.htmlUrl,
        liveUrl: proj.liveUrl || live.homepage || '',
        setupSnippet: proj.setupSnippet || live.setupSnippet || '',
        stars: live.stars,
        forks: live.forks,
        pushedAt: live.pushedAt,
        languages: live.languages,
        socialPreviewUrl: live.socialPreviewUrl,
        isLiveGitHub: true,
      };
    });

  return { projects: merged, githubFallback: fallback };
}
