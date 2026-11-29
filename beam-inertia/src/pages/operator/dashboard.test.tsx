// @vitest-environment jsdom
/**
 * The operator back-office landing (`operator/dashboard`). Its heading is in the app's own heading font, as the
 * packaged error page's is (error.test.tsx): `font-serif` names a serif no app theme defines.
 */
import { cleanup, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, expect, it, vi } from 'vitest';

vi.mock('@inertiajs/react', () => ({
    Head: () => null,
    Link: ({ href, children }: { href: string; children?: ReactNode }) => <a href={href}>{children}</a>,
    usePage: () => ({ props: {} }),
}));

import OperatorDashboard from './dashboard';

afterEach(cleanup);

it('heads the operator landing in the app heading font, not a serif', () => {
    render(<OperatorDashboard staff={{ name: 'Ada', email: 'ada@example.test' }} />);

    const heading = screen.getByRole('heading', { level: 1, name: 'Operator' });
    expect(heading.className).not.toContain('font-serif');
    expect(heading.className).toContain('tracking-tight');
});
