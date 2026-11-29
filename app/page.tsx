import { getSession } from '@/lib/session';
import Greeting from '@/components/Greeting';

export default async function Home() {
  const session = await getSession();
  return <div className="py-10">{session && <Greeting name={session.name} />}</div>;
}
