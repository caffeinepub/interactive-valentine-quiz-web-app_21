# Specification

## Summary
**Goal:** Pivot the app into a single Valentine “Yes/No” prompt page with an evasive “No” interaction and a “Yes” meme reveal.

**Planned changes:**
- Replace the existing multi-step Valentine quiz UI in `frontend/src/App.tsx` with a single prompt that asks the user to be the Valentine’s date and shows exactly two buttons: “Yes” and “No”.
- Implement an evasive “No” button that moves away on hover (mouse/trackpad) and on touch interaction (iPad Chrome) so it is extremely difficult or impossible to activate.
- On “Yes” click, transition to a confirmation view that displays the exact text “Good choice ❤️” and shows a meme image from `frontend/public/assets/generated/`.
- Apply a simple romantic pink-and-white theme and ensure responsive, iPad-friendly usability.
- Reuse the existing floating hearts background effect (e.g., `frontend/src/components/FloatingHearts.tsx`) without reintroducing any multi-step flows.

**User-visible outcome:** On launch, users see a romantic Valentine prompt with “Yes” and an evasive “No”; tapping “Yes” reveals a meme image and the message “Good choice ❤️”.
