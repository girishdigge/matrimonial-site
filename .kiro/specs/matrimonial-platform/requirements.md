# Requirements Document

## Introduction

A production-ready matrimonial web application MVP that enables users to create profiles, find compatible matches, and connect with potential partners. The system provides secure authentication, comprehensive profile management with mandatory camera-captured photos, intelligent matching based on preferences, and connection management features.

## Glossary

- **Matrimonial_System**: The complete web application for matrimonial services
- **User_Profile**: A complete user account with personal details, preferences, and verification status
- **Match_Algorithm**: The system component that filters and displays compatible profiles
- **Connection_Request**: A formal request sent from one user to another to initiate contact
- **Camera_Capture**: The mandatory live camera photo capture functionality for profile pictures
- **Profile_Verification**: The process of marking a profile as complete and active after photo upload
- **Partner_Preferences**: User-defined criteria for filtering potential matches

## Requirements

### Requirement 1

**User Story:** As a new user, I want to register and authenticate securely, so that I can access the matrimonial platform safely.

#### Acceptance Criteria

1. WHEN a user provides valid email and password THEN the Matrimonial_System SHALL create a Supabase authentication account and sync with Prisma User record
2. WHEN a user attempts login with valid credentials THEN the Matrimonial_System SHALL authenticate via Supabase and redirect based on profile completion status
3. WHEN a user registers THEN the Matrimonial_System SHALL send email verification and require confirmation before profile access
4. WHEN an authenticated user accesses protected routes THEN the Matrimonial_System SHALL validate session and redirect unauthenticated users to login
5. WHEN Supabase authentication occurs THEN the Matrimonial_System SHALL automatically upsert corresponding Prisma User record with matching UUID

### Requirement 2

**User Story:** As a registered user, I want to complete my profile through guided onboarding, so that I can participate in the matching system.

#### Acceptance Criteria

1. WHEN a user completes basic information form THEN the Matrimonial_System SHALL save name, gender, date of birth, religion, and caste to User record
2. WHEN a user completes additional details form THEN the Matrimonial_System SHALL save height, salary, and bio information
3. WHEN a user progresses through onboarding steps THEN the Matrimonial_System SHALL persist data after each step completion
4. WHEN a user has incomplete profile THEN the Matrimonial_System SHALL redirect to onboarding and prevent dashboard access
5. WHEN all onboarding steps are completed including photo THEN the Matrimonial_System SHALL mark profile as verified and redirect to dashboard

### Requirement 3

**User Story:** As a user completing my profile, I want to capture my photo using live camera, so that I can provide authentic profile pictures.

#### Acceptance Criteria

1. WHEN a user accesses camera capture step THEN the Matrimonial_System SHALL request camera permissions and display live video stream
2. WHEN a user captures photo THEN the Matrimonial_System SHALL convert video frame to image blob and provide preview with retake option
3. WHEN a user confirms captured photo THEN the Matrimonial_System SHALL upload directly to Cloudinary using unsigned preset
4. WHEN photo upload completes THEN the Matrimonial_System SHALL save Cloudinary URL to User profilePic field via Server Action
5. WHEN camera capture is accessed on iOS Safari THEN the Matrimonial_System SHALL use playsInline and muted attributes for proper video display
6. WHEN camera stream is no longer needed THEN the Matrimonial_System SHALL stop all video tracks to prevent memory leaks

### Requirement 4

**User Story:** As a user, I want to set partner preferences, so that I can receive relevant match suggestions.

#### Acceptance Criteria

1. WHEN a user sets age preferences THEN the Matrimonial_System SHALL save minimum and maximum age values to PartnerPreference record
2. WHEN a user sets height preferences THEN the Matrimonial_System SHALL save minimum and maximum height values in centimeters
3. WHEN a user selects preferred religions THEN the Matrimonial_System SHALL save array of Religion enum values
4. WHEN partner preferences are updated THEN the Matrimonial_System SHALL cascade update to linked User record
5. WHEN preferences form is submitted THEN the Matrimonial_System SHALL validate all inputs using Zod schema before database save

### Requirement 5

**User Story:** As a verified user, I want to browse compatible matches, so that I can find potential partners.

#### Acceptance Criteria

1. WHEN a user accesses dashboard THEN the Matrimonial_System SHALL display profiles of opposite gender with verified status only
2. WHEN displaying matches THEN the Matrimonial_System SHALL filter profiles based on user's partner preferences for age, height, and religion
3. WHEN a match profile is displayed THEN the Matrimonial_System SHALL show name, age, height, religion, bio, and profile picture
4. WHEN a user views match feed THEN the Matrimonial_System SHALL exclude profiles where connection request already exists
5. WHEN no matches meet criteria THEN the Matrimonial_System SHALL display appropriate message suggesting preference adjustment

### Requirement 6

**User Story:** As a user viewing matches, I want to send connection requests, so that I can initiate contact with potential partners.

#### Acceptance Criteria

1. WHEN a user clicks connect on a match THEN the Matrimonial_System SHALL create ConnectionRequest record with PENDING status
2. WHEN a connection request is sent THEN the Matrimonial_System SHALL prevent duplicate requests between same users
3. WHEN a user sends connection request THEN the Matrimonial_System SHALL optionally include personal message with request
4. WHEN connection request is created THEN the Matrimonial_System SHALL update UI to reflect sent status immediately
5. WHEN connection request fails THEN the Matrimonial_System SHALL display error message and maintain original UI state

### Requirement 7

**User Story:** As a user receiving connection requests, I want to accept or reject them, so that I can manage my connections.

#### Acceptance Criteria

1. WHEN a user receives connection request THEN the Matrimonial_System SHALL display sender profile with accept and reject options
2. WHEN a user accepts connection request THEN the Matrimonial_System SHALL update status to ACCEPTED and create mutual connection
3. WHEN a user rejects connection request THEN the Matrimonial_System SHALL update status to REJECTED and remove from pending list
4. WHEN connection status changes THEN the Matrimonial_System SHALL update both users' connection lists immediately
5. WHEN user views connections page THEN the Matrimonial_System SHALL display separate sections for sent, received, and accepted connections

### Requirement 8

**User Story:** As a system administrator, I want all data operations to follow server-client boundaries, so that the application maintains security and performance.

#### Acceptance Criteria

1. WHEN database mutations occur THEN the Matrimonial_System SHALL execute all Prisma operations exclusively in Server Actions
2. WHEN client components need data THEN the Matrimonial_System SHALL use Supabase client for authentication only
3. WHEN Server Actions execute THEN the Matrimonial_System SHALL validate user authentication before database operations
4. WHEN client uploads images THEN the Matrimonial_System SHALL upload directly to Cloudinary without server intermediary
5. WHEN sensitive operations occur THEN the Matrimonial_System SHALL use Supabase Service Role Key on server-side only

### Requirement 9

**User Story:** As a user on mobile devices, I want the application to work seamlessly, so that I can use it on any device.

#### Acceptance Criteria

1. WHEN a user accesses the application on mobile THEN the Matrimonial_System SHALL display responsive UI at minimum 320px width
2. WHEN a user uses camera on iOS Safari THEN the Matrimonial_System SHALL properly handle video stream with device-specific attributes
3. WHEN a user uses camera on Android Chrome THEN the Matrimonial_System SHALL capture photos with consistent quality and format
4. WHEN forms are displayed on mobile THEN the Matrimonial_System SHALL provide appropriate input types and validation feedback
5. WHEN navigation occurs on mobile THEN the Matrimonial_System SHALL maintain usable touch targets and readable text sizes
