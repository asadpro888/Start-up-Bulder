// Mock in-memory storage for development
interface User {
	email: string;
	password: string;
	name: string;
	image?: string;
}

const users = new Map<string, User>();
const sessions = new Map<string, Record<string, unknown>>();

export const mockAuthAdapter = {
	async createUser(user: User) {
		const id = Math.random().toString(36).substr(2, 9);
		const newUser = { id, ...user, createdAt: new Date() };
		users.set(user.email, newUser);
		return newUser;
	},

	async getUserByEmail(email: string) {
		return users.get(email) || null;
	},

	async getUserById(id: string) {
		for (const user of users.values()) {
			if ((user as unknown as Record<string, unknown>).id === id) return user;
		}
		return null;
	},

	async updateUser(id: string, data: Partial<User>) {
		for (const user of users.values()) {
			if ((user as unknown as Record<string, unknown>).id === id) {
				const updated = { ...user, ...data };
				users.set(user.email, updated);
				return updated;
			}
		}
		return null;
	},

	async deleteUser(id: string) {
		for (const [email, user] of users.entries()) {
			if ((user as unknown as Record<string, unknown>).id === id) {
				users.delete(email);
				return true;
			}
		}
		return false;
	},

	async createSession(data: Record<string, unknown>) {
		const token = Math.random().toString(36).substr(2, 16);
		const session = {
			...data,
			token,
			createdAt: new Date(),
			expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
		};
		sessions.set(token, session);
		return session;
	},

	async getSession(token: string) {
		return sessions.get(token) || null;
	},

	async deleteSession(token: string) {
		sessions.delete(token);
		return true;
	},

	async updateSession(token: string, data: Record<string, unknown>) {
		const session = sessions.get(token);
		if (session) {
			const updated = { ...session, ...data };
			sessions.set(token, updated);
			return updated;
		}
		return null;
	},

	async listSessions(userId: string) {
		return Array.from(sessions.values()).filter(s => (s as unknown as Record<string, unknown>).userId === userId);
	},

	async createAccount(data: Record<string, unknown>) {
		return { ...data, id: Math.random().toString(36).substr(2, 9) };
	},

	async getAccount() {
		return null;
	},

	async createVerification(data: Record<string, unknown>) {
		return { ...data, id: Math.random().toString(36).substr(2, 9) };
	},

	async getVerificationByToken() {
		return null;
	},

	async deleteVerification() {
		return true;
	},

	async createPasskey(data: Record<string, unknown>) {
		return { ...data, id: Math.random().toString(36).substr(2, 9) };
	},

	async getPasskeyByCredentialId() {
		return null;
	},

	async listPasskeysByUserId() {
		return [];
	},

	async deletePasskey() {
		return true;
	},
};
