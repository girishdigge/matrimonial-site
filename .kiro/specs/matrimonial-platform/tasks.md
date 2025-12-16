# Implementation Plan

- [x] 1. Foundation Setup

  - Initialize Next.js 15+ project with TypeScript and App Router
  - Install and configure dependencies: Prisma, Supabase, shadcn/ui, React Hook Form, Zod, Nuqs, fast-check
  - Setup environment variables for Supabase, Cloudinary, and Resend
  - Initialize Prisma schema and run initial migration
  - Configure shadcn/ui components and Tailwind CSS
  - _Requirements: 8.1, 8.2_

- [ ] 2. Database and Authentication Infrastructure

  - Create Supabase client helpers for server and client-side operations
  - Implement Prisma client configuration with connection pooling
  - Create authentication middleware for route protection
  - Setup Zod validation schemas for all forms
  - Create base Server Action pattern with error handling
  - _Requirements: 1.1, 1.5, 8.3_

- [ ]\* 2.1 Write property test for authentication user sync

  - **Property 1: Authentication creates synchronized user records**
  - **Validates: Requirements 1.1, 1.5**

- [ ] 3. Authentication Pages and Flow

  - Create login page with email/password form using React Hook Form
  - Create registration page with email verification flow
  - Implement email verification landing page
  - Create Server Actions for sign up, sign in, and sign out
  - Implement automatic Prisma user sync on authentication
  - Add loading states and error handling for auth forms
  - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [ ]\* 3.1 Write property test for authentication redirects

  - **Property 2: Authentication redirects based on profile completion**
  - **Validates: Requirements 1.2, 2.4**

- [ ] 4. Basic Onboarding Forms (Steps 1, 2, 4)

  - Create onboarding layout with step navigation using Nuqs
  - Implement BasicInfoForm component for name, gender, DOB, religion, caste
  - Implement AdditionalDetailsForm component for height, salary, bio
  - Implement PreferencesForm component for partner preferences
  - Create Server Actions for saving onboarding data
  - Add form validation and progress persistence
  - _Requirements: 2.1, 2.2, 2.3, 4.1, 4.2, 4.3, 4.5_

- [ ]\* 4.1 Write property test for form data persistence

  - **Property 3: Form data persistence**
  - **Validates: Requirements 2.1, 2.2, 4.1, 4.2, 4.3**

- [ ] 5. Camera Capture Component (Critical)

  - Create CameraCapture component with getUserMedia API
  - Implement live video stream with iOS Safari compatibility (playsInline, muted)
  - Add photo capture functionality using canvas element
  - Implement preview with retake and confirm options
  - Add proper video track cleanup to prevent memory leaks
  - Handle camera permission errors and device compatibility
  - _Requirements: 3.1, 3.2, 3.6_

- [ ]\* 5.1 Write property test for camera resource cleanup

  - **Property 5: Camera resource cleanup**
  - **Validates: Requirements 3.6**

- [ ] 6. Cloudinary Integration

  - Setup Cloudinary unsigned upload preset configuration
  - Integrate photo upload in CameraCapture component
  - Create Server Action to save Cloudinary URL to user profile
  - Implement upload progress indication and error handling
  - Add image optimization and format handling
  - _Requirements: 3.3, 3.4_

- [ ]\* 6.1 Write property test for photo capture workflow

  - **Property 4: Photo capture workflow**
  - **Validates: Requirements 3.2, 3.3, 3.4**

- [ ] 7. Profile Completion and Verification

  - Implement profile completion logic and isVerified flag update
  - Create profile completion banner component
  - Add redirect logic for incomplete profiles
  - Integrate camera capture as mandatory step 3 in onboarding
  - Complete onboarding flow with dashboard redirect
  - _Requirements: 2.4, 2.5_

- [ ] 8. Checkpoint - Ensure all tests pass

  - Ensure all tests pass, ask the user if questions arise.

- [ ] 9. Match Discovery System

  - Create match feed page layout and components
  - Implement Server Action for fetching matches with filtering
  - Create MatchCard component with profile display
  - Add match filtering based on partner preferences (age, height, religion)
  - Implement opposite gender and verified profile filtering
  - Add empty state handling for no matches
  - _Requirements: 5.1, 5.2, 5.3, 5.5_

- [ ]\* 9.1 Write property test for match filtering accuracy

  - **Property 6: Match filtering accuracy**
  - **Validates: Requirements 5.1, 5.2**

- [ ] 10. Connection Request System

  - Create Server Action for sending connection requests
  - Implement connection request UI in MatchCard component
  - Add duplicate request prevention logic
  - Create connections page with sent, received, and accepted sections
  - Implement Server Actions for accepting and rejecting requests
  - Add real-time UI updates for connection status changes
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

- [ ]\* 10.1 Write property test for connection request uniqueness

  - **Property 7: Connection request uniqueness**
  - **Validates: Requirements 6.1, 6.2**

- [ ] 11. Connection Management

  - Create ConnectionsList component for managing requests
  - Implement received requests display with accept/reject actions
  - Add mutual connection creation on request acceptance
  - Implement connection status synchronization between users
  - Create separate sections for different connection states
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [ ]\* 11.1 Write property test for connection status synchronization

  - **Property 8: Connection status synchronization**
  - **Validates: Requirements 7.2, 7.3, 7.4**

- [ ] 12. Security and Server Action Validation

  - Implement authentication validation in all Server Actions
  - Add proper error handling and user feedback
  - Ensure Prisma operations are server-side only
  - Validate all Server Action inputs with Zod schemas
  - Add rate limiting for connection requests
  - _Requirements: 8.1, 8.3_

- [ ]\* 12.1 Write property test for server action authentication

  - **Property 9: Server action authentication**
  - **Validates: Requirements 8.3**

- [ ] 13. Mobile Responsiveness and Cross-Device Testing

  - Ensure responsive design at minimum 320px width
  - Test camera functionality on iOS Safari and Android Chrome
  - Optimize touch targets and text sizes for mobile
  - Add appropriate input types for mobile forms
  - Test navigation and usability across devices
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

- [ ]\* 13.1 Write property test for mobile responsiveness

  - **Property 10: Mobile responsiveness**
  - **Validates: Requirements 9.1, 9.4, 9.5**

- [ ] 14. Email Integration with Resend

  - Setup Resend API configuration and templates
  - Create email templates for registration verification
  - Implement email sending for connection requests and matches
  - Add email verification flow completion
  - Test email delivery and template rendering
  - _Requirements: 1.3_

- [ ]\* 14.1 Write unit tests for email functionality

  - Create unit tests for email template rendering
  - Write unit tests for email sending logic
  - Test email verification flow
  - _Requirements: 1.3_

- [ ] 15. Performance Optimization and Caching

  - Implement database query optimization with proper indexing
  - Add image lazy loading for match profiles
  - Configure Cloudinary automatic optimization
  - Implement client-side caching for user preferences
  - Add loading states for all async operations
  - _Requirements: 5.4_

- [ ] 16. Final Integration and Error Boundaries

  - Create comprehensive error boundaries for all major components
  - Implement global error handling and user feedback
  - Add toast notifications for all user actions
  - Test complete user journey from registration to connections
  - Verify all correctness properties are satisfied
  - _Requirements: All_

- [ ] 17. Final Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
