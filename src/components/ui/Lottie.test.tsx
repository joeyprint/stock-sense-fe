import { render, waitFor } from '@testing-library/react';
import lottie from 'lottie-web/build/player/lottie_light';
import { Lottie } from './Lottie';

const loadAnimation = jest.mocked(lottie.loadAnimation);

function setReducedMotion(matches: boolean) {
  window.matchMedia = jest.fn().mockReturnValue({ matches });
}

beforeEach(() => loadAnimation.mockClear());

it.each([
  { name: 'loops', reducedMotion: false, moving: true },
  {
    name: 'stays on the first frame when the user reduces motion',
    reducedMotion: true,
    moving: false,
  },
])('$name', async ({ reducedMotion, moving }) => {
  setReducedMotion(reducedMotion);
  render(<Lottie src="/lottie/search-empty.json" className="h-34 w-50" />);
  await waitFor(() =>
    expect(loadAnimation).toHaveBeenCalledWith(
      expect.objectContaining({
        path: '/lottie/search-empty.json',
        loop: moving,
        autoplay: moving,
      }),
    ),
  );
});

it('stops the animation when it leaves the page', async () => {
  setReducedMotion(false);
  const { unmount } = render(<Lottie src="/lottie/search-empty.json" className="h-34 w-50" />);
  await waitFor(() => expect(loadAnimation).toHaveBeenCalled());
  const { destroy } = loadAnimation.mock.results[0].value;
  expect(destroy).not.toHaveBeenCalled();
  unmount();
  expect(destroy).toHaveBeenCalledTimes(1);
});
