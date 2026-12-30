# Virtual Labs Platform Architecture

## Main Application
- src/app: Application pages and routes.
- src/components: Reusable UI components.
- src/components/simulations: Scientific simulation components.

## Main Routes
- / : Homepage.
- /labs : All laboratories.
- /labs/physics : Physics laboratory.
- /labs/chemistry : Chemistry laboratory.
- /labs/biology : Biology laboratory.
- /labs/anatomy : Anatomy laboratory.
- /labs/general-science : General science laboratory.
- /experiments : Experiments catalog.
- /experiments/[id] : Individual experiment pages.
- /login : Login page.

## Main Technologies
- Next.js and React.
- TypeScript.
- Tailwind CSS.
- Three.js and React Three Fiber.
- Supabase.
- Recharts.

## Simulation Architecture
Each simulation should be an independent reusable component.

Every simulation should support:
- Adjustable variables.
- Real-time calculations.
- Visual feedback.
- Scientific explanations.
- Reset functionality.

## Future Modules
- Authentication.
- Student dashboard.
- Admin dashboard.
- Database integration.
- AI educational assistant.
- Quiz and grading system.
- Progress tracking.
- Certificates and achievements.

## Development Principles
- Preserve existing working code.
- Use reusable components.
- Keep API secrets on the server.
- Validate all user inputs.
- Support Arabic RTL and English LTR.
- Test routes and simulations.