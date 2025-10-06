import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import Game from 'pages/game/Game';

const { mockUseParams } = vi.hoisted(() => {
    return {
        mockUseParams: vi.fn(),
    };
});

// Mock react-router-dom to inject the test slug
vi.mock('react-router-dom', async (importActual) => {
    const actual = await importActual<typeof import('react-router-dom')>();
    return {
        ...actual,
        useParams: mockUseParams,
    };
});

// Mock child components to isolate Game logic
vi.mock('components/game/start/StartScreen', () => ({
    default: ({ onStart, title }: { onStart: () => void; title: string }) => (
        <div data-testid="start-screen">
            <h1>{title}</h1>
            <button onClick={onStart}>Start Game</button>
        </div>
    ),
}));
vi.mock('components/game/image-area/ImageZoomArea', () => ({
    default: () => <div data-testid="image-zoom-area" />,
}));
vi.mock('@/components/game/sidebar/GameHUD', () => ({
    default: ({ time }: { time: number }) => (
        <div data-testid="game-hud">Time: {time}</div>
    ),
}));

vi.mock('assets/data/games.json', () => ({
    default: [
        {
            title: 'Large City',
            slug: 'large-city',
            imageSrc: '/games/City/City.jpg',
            difficulty: 'Low',
            characters: [{ id: 1, name: 'Agent', img: '/img/Agent.jpg', area: [] }],
        },
        {
            title: 'The Convention',
            slug: 'the-convention',
            imageSrc: '/games/Convention/Convention.png',
            difficulty: 'Medium',
            characters: [{ id: 1, name: 'Mario and Perry', img: '/img/Mario.png', area: [] }],
        },
    ]
}));

// -----------------------------------------------------------------------------

describe('Game Component', () => {
    // Set up fake timers before each test
    beforeEach(() => {
        vi.useFakeTimers();
    });

    // clean up fake timers and mocks after each test
    afterEach(() => {
        vi.useRealTimers();
        vi.clearAllMocks();
    });

    // Test 1: Initial state and data upload
    it('it should render the StartScreen with the correct game title laoded', () => {
        // Arrange
        mockUseParams.mockReturnValue({ slug: 'large-city' });

        render(<Game />);

        // Assert
        expect(screen.getByTestId('start-screen')).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: /Large City/i })).toBeInTheDocument();
        expect(screen.queryByTestId('image-zoom-area')).not.toBeInTheDocument();
    });

    // Test 2: State transition and game elements
    it('it should switch to game view and display the HUD when Start is clicked', async () => {
        // Arrange
        mockUseParams.mockReturnValue({ slug: 'the-convention' });
        render(<Game />);

        const startButton = screen.getByRole('button', { name: /Start Game/i });
        
        // Act
        await act(async () => {
            fireEvent.click(startButton);
        });

        // Assert
        expect(screen.queryByTestId('start-screen')).not.toBeInTheDocument();
        expect(screen.getByTestId('image-zoom-area')).toBeInTheDocument();
        expect(screen.getByTestId('game-hud')).toBeInTheDocument();
        expect(screen.getByTestId('game-hud')).toHaveTextContent('Time: 0'); // Tiempo reiniciado
    });
    
    // Test 3: Timer logic (setInterval)
    it('it should increase the time every second once the game has started', async () => {
        mockUseParams.mockReturnValue({ slug: 'large-city' });
        render(<Game />);
        
        // Start the game
        await act(async () => {
            fireEvent.click(screen.getByRole('button', { name: /Start Game/i }));
        });

        const gameHUD = screen.getByTestId('game-hud');
        
        // Advance 5 seconds
        await act(async () => {
            vi.advanceTimersByTime(5000);
        });
        expect(gameHUD).toHaveTextContent('Time: 5');
    });

    // Test 4: Effect cleaning (Memory Leak Prevention)
    it('it should clear the setInterval when unmounting the component to prevent memory leaks', () => {
        mockUseParams.mockReturnValue({ slug: 'large-city' });
        const clearIntervalSpy = vi.spyOn(window, 'clearInterval');

        const { unmount } = render(<Game />);

        act(() => {
            fireEvent.click(screen.getByRole('button', { name: /Start Game/i }));
        });

        unmount();

        expect(clearIntervalSpy).toHaveBeenCalledOnce();
    });

    // Test 5: Handling of Game Not Found
    it('debe mostrar un mensaje de error si el slug de la URL no coincide con ningún juego', () => {
        // Arrange
        const nonExistentSlug = 'non-existent-game';
        mockUseParams.mockReturnValue({ slug: nonExistentSlug });

        render(<Game />);

        // Assert
        expect(screen.getByText(`Error: Game "${nonExistentSlug}" not found.`)).toBeInTheDocument();
        
        expect(screen.queryByTestId('start-screen')).not.toBeInTheDocument();
        expect(screen.queryByTestId('image-zoom-area')).not.toBeInTheDocument();
    });
});
