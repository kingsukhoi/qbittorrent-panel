// One shared formatter: Intl.DateTimeFormat construction is costly, and
// toLocale*String() builds a new one on every call (bad in large tables).
const dateTimeFormat = new Intl.DateTimeFormat(undefined, {
	dateStyle: "short",
	timeStyle: "medium",
});

export function formatDateTime(date: Date): string {
	return dateTimeFormat.format(date);
}
