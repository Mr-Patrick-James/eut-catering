-- Strip "CODE: XX | " prefix from descriptions
-- e.g. "CODE: U1 | Unli Rice with Drinks — ..." → "Unli Rice with Drinks — ..."
update menu_items
set description = trim(regexp_replace(description, '^CODE:\s*\S+\s*\|\s*', '', 'i'))
where description ~ '^CODE:\s*\S+\s*\|';

-- Also clean up any leftover leading/trailing whitespace or dashes
update menu_items
set description = trim(regexp_replace(description, '^[\s—\-]+', ''))
where description ~ '^[\s—\-]+';

-- Set empty descriptions to NULL
update menu_items
set description = null
where description = '' or description is not distinct from '';
