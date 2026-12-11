import Logo from '@/components/ui/Logo';
import Link from 'next/link';

type SectionKey = 'templates' | 'editor' | 'privacy' | 'questions';

export default function Footer({
  onNavigate,
  onScrollTop,
}: {
  onNavigate: (section: SectionKey) => void;
  onScrollTop: () => void;
}) {
  return (
    <footer className='border-t border-line bg-surface/50'>
      <div className='shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]'>
        <div className='max-w-xs'>
          <Logo onClick={onScrollTop} />
          <p className='mt-3 text-[12.5px] leading-[1.65] text-ink-soft'>
            A resume builder that runs in your browser. Free, open source and quiet about
            it.
          </p>
        </div>

        <nav aria-label='Product' className='text-[12.5px]'>
          <p className='text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint'>
            Product
          </p>
          <ul className='mt-3 space-y-2'>
            <li>
              <Link href='/builder' className='text-ink-soft transition-colors hover:text-ink'>
                Your resumes
              </Link>
            </li>
            <li>
              <button
                type='button'
                onClick={() => onNavigate('templates')}
                className='text-left text-ink-soft transition-colors hover:text-ink'
              >
                Templates
              </button>
            </li>
            <li>
              <button
                type='button'
                onClick={() => onNavigate('editor')}
                className='text-left text-ink-soft transition-colors hover:text-ink'
              >
                The editor
              </button>
            </li>
            <li>
              <Link
                href='/builder/example-resume'
                className='text-ink-soft transition-colors hover:text-ink'
              >
                Example resume
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label='Elsewhere' className='text-[12.5px]'>
          <p className='text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint'>
            Elsewhere
          </p>
          <ul className='mt-3 space-y-2'>
            <li>
              <button
                type='button'
                onClick={() => onNavigate('privacy')}
                className='text-left text-ink-soft transition-colors hover:text-ink'
              >
                How saving works
              </button>
            </li>
            <li>
              <button
                type='button'
                onClick={() => onNavigate('questions')}
                className='text-left text-ink-soft transition-colors hover:text-ink'
              >
                Questions
              </button>
            </li>
            <li>
              <a
                href='https://github.com/prajwl-dh/quick-resume-builder'
                target='_blank'
                rel='noreferrer'
                className='text-ink-soft transition-colors hover:text-ink'
              >
                Source code
              </a>
            </li>
            <li>
              <a
                href='https://prajwalonline.com'
                target='_blank'
                rel='noreferrer'
                className='text-ink-soft transition-colors hover:text-ink'
              >
                Made by prajwl-dh
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
