/** Editable 5e note fields. The GM selects fields in the note's connect-editable list. */
export const LIST_FIELDS = ['traits', 'spells', 'actions', 'bonus_actions', 'reactions'] as const;
export const EDIT_FIELDS = ['name', 'ac', 'hp', 'speed', 'stats', 'description', ...LIST_FIELDS] as const;
export type EditField = typeof EDIT_FIELDS[number];
export type ListField = typeof LIST_FIELDS[number];
export type EditItem = string | { name: string; desc: string };
export type EditableSheet = Partial<Record<Exclude<EditField, 'stats' | ListField>, string | number>>
  & Partial<Record<ListField, EditItem[]>> & { stats?: number[] };
export interface SheetEdit { base: EditableSheet; values: EditableSheet }

function isEditItem(entry: unknown): boolean {
  if (typeof entry === 'string') return entry.length <= 2000;
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return false;
  const item = entry as Record<string, unknown>;
  return Object.keys(item).every(key => key === 'name' || key === 'desc')
    && typeof item.name === 'string' && item.name.length <= 120
    && typeof item.desc === 'string' && item.desc.length <= 2000;
}

export function isEditableSheet(value: unknown): value is EditableSheet {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  return Object.entries(value).every(([key, item]) => {
    if (!(EDIT_FIELDS as readonly string[]).includes(key)) return false;
    if (key === 'stats') return Array.isArray(item) && item.length === 6 && item.every(n => Number.isInteger(n) && n >= 1 && n <= 30);
    if ((LIST_FIELDS as readonly string[]).includes(key)) {
      if (!Array.isArray(item)) return false;
      const entries: unknown[] = item;
      return entries.length <= 32
        && (entries.every(entry => typeof entry === 'string') || entries.every(entry => typeof entry === 'object'))
        && entries.every(isEditItem);
    }
    if (key === 'ac' || key === 'hp') return (typeof item === 'number' && Number.isFinite(item) && item >= 0 && item <= 9999)
      || (typeof item === 'string' && item.length <= 80);
    return typeof item === 'string' && item.length <= (key === 'description' ? 4000 : 120);
  });
}

export function isSheetEdit(value: unknown): value is SheetEdit {
  if (!value || typeof value !== 'object') return false;
  const edit = value as Partial<SheetEdit>;
  return isEditableSheet(edit.base) && isEditableSheet(edit.values)
    && Object.keys(edit.base).length > 0
    && Object.keys(edit.base).sort().join(',') === Object.keys(edit.values).sort().join(',');
}

/** Reads only fields explicitly selected by the note author. */
export function editableFields(front: Record<string, unknown>, fallbackName: string): EditableSheet | undefined {
  const selected = front['connect-editable'];
  if (!Array.isArray(selected)) return undefined;
  const result: EditableSheet = {};
  for (const key of EDIT_FIELDS) {
    if (!selected.includes(key)) continue;
    const value = key === 'name' ? front.name ?? fallbackName : front[key];
    if (!isEditableSheet({ [key]: value })) continue;
    Object.assign(result, { [key]: value });
  }
  return Object.keys(result).length ? result : undefined;
}
