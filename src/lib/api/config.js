const DEFAULT_API_BASE_URL = 'https://connectskool.fctesting.space/api';
const DEFAULT_INQUIRY_API_BASE_URL = 'https://fcadmin.fctesting.space/api';

export function normalizeApiBaseUrl(url, fallback = DEFAULT_API_BASE_URL) {
  const trimmed = (url || fallback).trim().replace(/\/+$/, '');
  return trimmed.endsWith('/api') ? trimmed : `${trimmed}/api`;
}

export const API_BASE_URL = normalizeApiBaseUrl(
  process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL,
  DEFAULT_API_BASE_URL
);

export const INQUIRY_API_BASE_URL = normalizeApiBaseUrl(
  process.env.SCHOOL_INQUIRY_API_BASE_URL,
  DEFAULT_INQUIRY_API_BASE_URL
);

export const API_ENDPOINTS = {
  schoolInquiries: `${INQUIRY_API_BASE_URL}/school-inquiries`,
  cmsPages: `${API_BASE_URL}/cms/getAllCmsPages`,
  cmsPage: (pageType) =>
    `${API_BASE_URL}/cms/getCmsPage/${encodeURIComponent(pageType)}`,
};
