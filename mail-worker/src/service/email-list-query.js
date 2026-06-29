const DEFAULT_EMAIL_ID_DESC = 9999999999;
const DEFAULT_EMAIL_ID_ASC = 0;
const DEFAULT_SIZE = 10;
const MAX_SIZE = 50;

function hasText(value) {
	return value !== undefined && value !== null && String(value).trim() !== '';
}

function isExactFlagEnabled(value) {
	if (value === true || value === 1) return true;
	const normalized = String(value || '').trim().toLowerCase();
	return normalized === '1' || normalized === 'true' || normalized === 'yes';
}

export function normalizeEmail(value) {
	const normalized = String(value || '').trim().toLowerCase();
	if (!normalized) return '';
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) return '';
	return normalized;
}

function normalizeSize(value) {
	const size = Number(value);
	if (!Number.isFinite(size) || size <= 0) return DEFAULT_SIZE;
	return Math.min(MAX_SIZE, Math.floor(size));
}

function normalizeTimeSort(value) {
	const timeSort = Number(value);
	if (!Number.isFinite(timeSort)) return 0;
	return timeSort ? 1 : 0;
}

function normalizeEmailId(value, timeSort) {
	const emailId = Number(value);
	if (Number.isFinite(emailId) && emailId > 0) return Math.floor(emailId);
	return timeSort ? DEFAULT_EMAIL_ID_ASC : DEFAULT_EMAIL_ID_DESC;
}

export function exactAccountEmailListOptions(params = {}) {
	if (!isExactFlagEnabled(params.exactAccountEmail)) return null;
	if (params.type !== 'receive') return null;
	if (hasText(params.name) || hasText(params.subject) || hasText(params.userEmail)) return null;

	const accountEmail = normalizeEmail(params.accountEmail);
	if (!accountEmail) return null;

	const timeSort = normalizeTimeSort(params.timeSort);
	return {
		accountEmail,
		size: normalizeSize(params.size),
		emailId: normalizeEmailId(params.emailId, timeSort),
		timeSort,
	};
}
