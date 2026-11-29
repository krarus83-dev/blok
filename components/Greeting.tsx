'use client';
import { useLang } from './LangProvider';

export default function Greeting({ name }: { name: string }) {
  const { t } = useLang();
  return <p className="text-xl font-semibold">{t('home.hello', { name })}</p>;
}
