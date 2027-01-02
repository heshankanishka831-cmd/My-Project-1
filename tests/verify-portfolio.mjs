import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const cvHtml = fs.readFileSync(path.join(rootDir, 'cv.html'), 'utf8');
const readmeMd = fs.readFileSync(path.join(rootDir, 'README.md'), 'utf8');

describe('Portfolio Structure & Assets', () => {
    it('contains required core sections and interactive elements in index.html', () => {
        for (const id of ['welcome-screen', 'enter-portfolio', 'projects-grid', 'project-modal', 'contact', 'msg']) {
            assert.ok(indexHtml.includes(`id="${id}"`), `Missing element with id="${id}"`);
        }
        assert.ok(cvHtml.includes('<!DOCTYPE html>'), 'cv.html should be a valid HTML document');
    });

    it('references existing local stylesheet, images, and PDF assets', () => {
        const requiredFiles = [
            'style.css',
            'cv.html',
            'public/images/image1.png',
            'public/images/profile-photo.png',
            'public/M H V H K MENIKGE.pdf'
        ];
        for (const relPath of requiredFiles) {
            assert.ok(fs.existsSync(path.join(rootDir, relPath)), `Missing asset: ${relPath}`);
        }
    });
});

describe('Repository Links & Security', () => {
    it('has no stale My-Project-* GitHub URLs in index.html or README.md', () => {
        assert.doesNotMatch(indexHtml, /github\.com\/heshankanishka831-cmd\/My-[Pp]roject-/);
        assert.doesNotMatch(readmeMd, /github\.com\/heshankanishka831-cmd\/My-[Pp]roject-/);
    });

    it('links to all renamed project repositories in index.html', () => {
        const expectedRepos = [
            'drivemate-vehicle-service',
            'tool-rental-management-system',
            'lanka-epassport-issuing-system',
            'gym-membership-billing-system',
            'general-knowledge-quiz-app'
        ];
        for (const repo of expectedRepos) {
            assert.ok(
                indexHtml.includes(`https://github.com/heshankanishka831-cmd/${repo}`),
                `Expected link to ${repo} in index.html`
            );
        }
    });

    it('includes rel="noopener noreferrer" on all target="_blank" links in index.html', () => {
        const blankMatches = indexHtml.match(/<a\b[^>]*target="_blank"[^>]*>/g) || [];
        assert.ok(blankMatches.length > 0, 'Expected at least one target="_blank" link');
        for (const tag of blankMatches) {
            assert.match(tag, /rel="noopener noreferrer"/, `Missing rel="noopener noreferrer" on ${tag}`);
        }
    });
});

describe('Contact Form Handling', () => {
    it('checks response.ok and disables submit button during submission', () => {
        assert.ok(indexHtml.includes('if (!response.ok)'), 'Contact form handler should check response.ok');
        assert.ok(indexHtml.includes('submitButton.disabled = true'), 'Submit button should be disabled while sending');
        assert.ok(indexHtml.includes('submitButton.disabled = false'), 'Submit button should be re-enabled in finally');
        assert.ok(indexHtml.includes('aria-live="polite"'), '#msg status element should have aria-live="polite"');
    });
});
