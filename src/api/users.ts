import { authenticate } from '../utils/auth';
import { paginate } from '../utils/pagination';

interface User {
  id: string;
  name: string;
  email: string;
}

export async function getUsers(req: Request): Promise<Response> {
  await authenticate(req);

  const { page, pageSize } = paginate(req);
  const users: User[] = []; // from database
  const total = 0;

  return new Response(JSON.stringify({
    data: users,
    pagination: { page, pageSize, total }
  }), { status: 200 });
}
