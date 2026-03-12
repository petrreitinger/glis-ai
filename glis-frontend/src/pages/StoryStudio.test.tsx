import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import StoryStudio from './StoryStudio';

// Testy hlavní stránky Story Studio // Tests for main Story Studio page
describe('StoryStudio', () => {
    it('renders the page title', () => {
        render(
            <BrowserRouter>
                <StoryStudio />
            </BrowserRouter>
        );
        expect(screen.getByText('Story Studio')).toBeInTheDocument();
    });

    it('renders the textarea placeholder', () => {
        render(
            <BrowserRouter>
                <StoryStudio />
            </BrowserRouter>
        );
        expect(screen.getByPlaceholderText('Describe the scene or paste your diary entry...')).toBeInTheDocument();
    });

    it('renders generate button as disabled initially', () => {
        render(
            <BrowserRouter>
                <StoryStudio />
            </BrowserRouter>
        );
        const button = screen.getByText('Generate Scene');
        expect(button.closest('button')).toBeDisabled();
    });

    it('renders duration selector with default value', () => {
        render(
            <BrowserRouter>
                <StoryStudio />
            </BrowserRouter>
        );
        expect(screen.getByDisplayValue('10s (High - Kling 2.6)')).toBeInTheDocument();
    });

    it('renders Director\'s Monitor section', () => {
        render(
            <BrowserRouter>
                <StoryStudio />
            </BrowserRouter>
        );
        // CSS uppercase transformuje text – DOM má originální text // CSS uppercase transforms text – DOM has original text
        expect(screen.getByText("Director's Monitor")).toBeInTheDocument();
    });
});
