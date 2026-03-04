export async function createConnection() {
  return {
    query: async (sql: string) => ({ rows: [] }),
    close: () => {},
  };
}
