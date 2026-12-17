# SkillSwap Live

A community-driven platform where neighbours create, join, and track social service events in their local area, from winter clothes drives in Mirpur to tree plantations in Uttara.

**Live site:** https://skillswap-live-client.vercel.app

## Features

- **Create and manage events:** logged-in users can host events with a title, description, type, thumbnail, location, future date, and seat limit, then edit or delete their own events.
- **Join events in one click:** anyone can view event details, and logged-in users can join. Duplicate joins and full events are blocked on the server.
- **Upcoming events with search and filter:** only future events are shown, with live search by title or location and filtering by event type.
- **Live seat tracking:** every event shows how many volunteers joined and how many seats are left, with a progress bar.
- **Secure authentication:** email/password and GitHub login with BetterAuth and MongoDB, plus JWT-protected API routes so users can only change their own events.
- **Joined events dashboard:** a private page listing every event the user joined, sorted by date.
- **Profile update:** users can change their name and profile picture.
- **Light and dark themes:** a theme toggle that changes the whole site and remembers the choice.
- **Responsive design with loading skeletons:** works on mobile, tablet, and desktop.

## Tech Stack

- **Frontend:** Next.js (App Router), DaisyUI, Tailwind CSS, React Hot Toast, React Icons
- **Authentication:** BetterAuth with MongoDB adapter and JWT plugin
- **Backend:** Express.js, MongoDB, jose (JWT verification)

## Repositories

- Client: https://github.com/Mahbuba9/skillswap-live-client
- Server: https://github.com/Mahbuba9/skillswap-live-server