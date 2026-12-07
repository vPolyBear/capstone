import { AppState } from 'react-native';
import { act, fireEvent, render, waitFor } from '@testing-library/react-native';
import { describe, expect, test, jest } from '@jest/globals';
import Toast from 'react-native-toast-message';

jest.mock('expo-audio', () => {
  const mockPlayer = {
    play: jest.fn(() => {
      throw new Error('Audio playback failed');
    }),
    pause: jest.fn(),
    seekTo: jest.fn(),
  };

  return {
    useAudioPlayer: jest.fn(() => mockPlayer),
    useAudioPlayerStatus: jest.fn(() => ({
      playing: false,
      currentTime: 0,
      duration: 60,
    })),
    setAudioModeAsync: jest.fn().mockResolvedValue(undefined),
  };
});

import Activities from '../app/activities';

describe('Activities screen integration', () => {
  const sections = [
    {
      button: 'Breathing Activity 🌬️',
      title: 'Select A Breathing Activity',
      first: 'Box Breathing',
      second: 'Belly Breathing',
      instructions: /Breathe in for 4 seconds/,
    },
    {
      button: 'Sound Activity 🔊',
      title: 'Select A Sound Activity',
      first: 'Music',
      second: 'Noises',
      instructions: /Generate New Music/,
    },
    {
      button: 'Creative Activity 🎨',
      title: 'Select A Creative Activity',
      first: 'Bright Colors Drawing',
      second: 'Pastel Colors Drawing',
      instructions: /Ex. Draw your favorite animal/,
    },
    {
      button: 'Physical Activity 🌅',
      title: 'Select A Physical Activity',
      first: 'Indoor Physical Activities',
      second: 'Outdoor Physical Activities',
      instructions: /Generate New Activity/,
    },
    {
      button: 'Self-Care Activity 🍵',
      title: 'Select A Self-Care Activity',
      first: 'Short Self-Care Activities',
      second: 'Long Self-Care Activities',
      instructions: /Generate New Activity/,
    },
  ];

  test.each(sections)('TC-107 lists two $title choices and lets the user replay an activity', async (section) => {
    const { getByText, queryByText } = await render(<Activities />);

    await fireEvent.press(getByText(section.button));
    expect(getByText(section.title)).toBeTruthy();
    expect(getByText(section.first)).toBeTruthy();
    expect(getByText(section.second)).toBeTruthy();

    await fireEvent.press(getByText(section.first));
    expect(getByText(section.instructions)).toBeTruthy();

    await fireEvent.press(getByText('Back'));
    expect(getByText(section.title)).toBeTruthy();
    await fireEvent.press(getByText(section.first));
    expect(getByText(section.instructions)).toBeTruthy();

    expect(queryByText(section.title)).toBeNull();
  }, 20000);

  test('TC-036 displays a toast when an activity fails to start', async () => {
    const originalDescriptor = Object.getOwnPropertyDescriptor(
      AppState,
      'currentState'
    );

    Object.defineProperty(AppState, 'currentState', {
      configurable: true,
      get: () => 'active',
    });

    const toastSpy = jest.spyOn(Toast, 'show');

    try {
      const { getByText } = await render(<Activities />);

      await fireEvent.press(getByText('Sound Activity 🔊'));
      await fireEvent.press(getByText('Music'));

      await waitFor(() => {
        expect(toastSpy).toHaveBeenCalledWith(
          expect.objectContaining({
            type: 'error',
            text1: "Music activity couldn't start",
            text2: 'Something went wrong. Please try again.',
          })
        );
      });
    } finally {
      toastSpy.mockRestore();

      if (originalDescriptor) {
        Object.defineProperty(AppState, 'currentState', originalDescriptor);
      } else {
        delete AppState.currentState;
      }
    }
  }, 20000);

  test('TC-037 keeps the activity open when returning to the app', async () => {
    const originalDescriptor = Object.getOwnPropertyDescriptor(
      AppState,
      'currentState'
    );

    Object.defineProperty(AppState, 'currentState', {
      configurable: true,
      get: () => 'active',
    });

    const appStateListener = jest.fn();

    const addListenerSpy = jest.spyOn(AppState, 'addEventListener')
      .mockImplementation((event, callback) => {
        if (event === 'change') {
          appStateListener.mockImplementation(callback);
        }

        return { remove: jest.fn() };
      });

    const randomSpy = jest.spyOn(Math, 'random').mockReturnValue(0);

    try {
      const { getByText } = await render(<Activities />);

      await fireEvent.press(getByText('Physical Activity 🌅'));
      await fireEvent.press(getByText('Indoor Physical Activities'));

      expect(getByText('Walk on a Treadmill')).toBeTruthy();

      act(() => {
        appStateListener('background');
      });

      act(() => {
        appStateListener('active');
      });

      expect(getByText('Walk on a Treadmill')).toBeTruthy();
    } finally {
      addListenerSpy.mockRestore();
      randomSpy.mockRestore();

      if (originalDescriptor) {
        Object.defineProperty(AppState, 'currentState', originalDescriptor);
      } else {
        delete AppState.currentState;
      }
    }
  }, 20000);
});
