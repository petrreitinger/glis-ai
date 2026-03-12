import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';

// Mock VoiceInput – závisí na MediaRecorder API // Mock VoiceInput – depends on MediaRecorder API
vi.mock('../components/VoiceInput', () => ({
    default: ({ onTranscript }: any) => <div data-testid="voice-input">VoiceInput Mock</div>
}));

import DiaryDashboard from './DiaryDashboard';

// Testy deníkové stránky // Tests for diary dashboard page
describe('DiaryDashboard', () => {
    it('renders the page heading', () => {
        render(
            <BrowserRouter>
                <DiaryDashboard />
            </BrowserRouter>
        );
        expect(screen.getByText('How was your day?')).toBeInTheDocument();
    });

    it('renders voice and text toggle buttons', () => {
        render(
            <BrowserRouter>
                <DiaryDashboard />
            </BrowserRouter>
        );
        expect(screen.getByText('Voice')).toBeInTheDocument();
        expect(screen.getByText('Text')).toBeInTheDocument();
    });

    it('defaults to text mode with textarea visible', () => {
        render(
            <BrowserRouter>
                <DiaryDashboard />
            </BrowserRouter>
        );
        expect(screen.getByPlaceholderText('Write about your day...')).toBeInTheDocument();
    });

    it('renders weekly recap section', () => {
        render(
            <BrowserRouter>
                <DiaryDashboard />
            </BrowserRouter>
        );
        expect(screen.getByText('Weekly Recap')).toBeInTheDocument();
        expect(screen.getByText('3/7 Days Logged')).toBeInTheDocument();
    });

    it('generate button is disabled without input', () => {
        render(
            <BrowserRouter>
                <DiaryDashboard />
            </BrowserRouter>
        );
        const button = screen.getByText('Generate Scene');
        expect(button.closest('button')).toBeDisabled();
    });
});
