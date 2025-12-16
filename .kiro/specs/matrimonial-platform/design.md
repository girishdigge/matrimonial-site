# Design Document

## Overview

The matrimonial platform is a Next.js 15+ application using App Router with TypeScript, implementing a secure, scalable architecture for matchmaking services. The system follows strict server-client boundaries with Supabase authentication, Prisma ORM for database operations, and Cloudinary for image storage. The application emphasizes mobile-first design with mandatory camera capture for profile verification.

## Architecture

### Technology Stack

- **Frontend**: Next.js 15+ (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js Server Actions, Prisma ORM
- **Database**: Supabase PostgreSQL
- **Authentication**: Supabase Auth (Email/Password + Magic Links)
- **Image Storage**: Cloudinary (Unsigned Uploads)
- **Email**: Resend
- **Forms**: React Hook Form + Zod
- **URL State**: Nuqs

### System Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Client Side   │    │   Server Side    │    │   External      │
│                 │    │                  │    │   Services      │
├─────────────────┤    ├──────────────────┤    ├─────────────────┤
│ • React Forms   │◄──►│ • Server Actions │◄──►│ • Supabase DB   │
│ • Supabase Auth │    │ • Prisma ORM     │    │ • Cloudinary    │
│ • Camera API    │    │ • Auth Validation│    │ • Resend Email  │
│ • Cloudinary    │    │ • Business Logic │    │                 │
│   Upload        │    │                  │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

### Authentication Flow

1. User registers/logs in via Supabase Auth
2. Server Actions validate Supabase session
3. Prisma User record is automatically upserted with matching UUID
4. Middleware redirects based on profile completion status

## Components and Interfaces

### Route Structure

```
app/
├── (auth)/
│   ├── login/page.tsx           # Email/password authentication
│   ├── register/page.tsx        # User registration
│   └── verify-email/page.tsx    # Email verification landing
├── (onboarding)/
│   └── onboarding/page.tsx      # Multi-step profile setup
├── (dashboard)/
│   ├── dashboard/page.tsx       # Match feed and profile management
│   └── connections/page.tsx     # Connection request management
├── layout.tsx                   # Root layout with auth middleware
└── page.tsx                     # Landing/redirect page
```

### Component Architecture

#### Authentication Components

- **LoginForm.tsx**: Email/password login with Supabase client
- **RegisterForm.tsx**: User registration with email verification
- **AuthMiddleware**: Route protection and redirect logic

#### Onboarding Components

- **BasicInfoForm.tsx**: Name, gender, DOB, religion, caste collection
- **AdditionalDetailsForm.tsx**: Height, salary, bio information
- **CameraCapture.tsx**: Live camera photo capture (client-side only)
- **PreferencesForm.tsx**: Partner preference configuration

#### Dashboard Components

- **MatchCard.tsx**: Individual profile display with connect functionality
- **ConnectionsList.tsx**: Sent, received, and accepted connections
- **ProfileBanner.tsx**: Profile completion status indicator

### Server Actions Interface

#### Authentication Actions (`actions/auth.ts`)

```typescript
export async function signUp(
  email: string,
  password: string
): Promise<ActionResult>;
export async function signIn(
  email: string,
  password: string
): Promise<ActionResult>;
export async function signOut(): Promise<ActionResult>;
export async function syncUser(): Promise<ActionResult>;
```

#### Profile Actions (`actions/profile.ts`)

```typescript
export async function updateBasicInfo(
  data: BasicInfoInput
): Promise<ActionResult>;
export async function updateAdditionalDetails(
  data: AdditionalDetailsInput
): Promise<ActionResult>;
export async function saveProfilePicture(
  imageUrl: string
): Promise<ActionResult>;
export async function updatePreferences(
  data: PreferencesInput
): Promise<ActionResult>;
```

#### Connection Actions (`actions/connections.ts`)

```typescript
export async function sendConnectionRequest(
  receiverId: string,
  message?: string
): Promise<ActionResult>;
export async function respondToRequest(
  requestId: string,
  action: 'accept' | 'reject'
): Promise<ActionResult>;
export async function getMatches(filters?: MatchFilters): Promise<User[]>;
export async function getConnections(): Promise<ConnectionData>;
```

## Data Models

### User Model

```typescript
interface User {
  id: string; // UUID matching Supabase Auth
  email: string;
  name?: string;
  gender?: Gender;
  dateOfBirth?: Date;
  bio?: string;
  religion?: Religion;
  caste?: string;
  height?: number; // in centimeters
  salary?: number; // annual salary
  profilePic?: string; // Cloudinary URL
  isVerified: boolean; // true after photo upload
  createdAt: Date;
  updatedAt: Date;
}
```

### Partner Preferences Model

```typescript
interface PartnerPreference {
  id: string;
  userId: string;
  minAge?: number;
  maxAge?: number;
  minHeight?: number; // in centimeters
  maxHeight?: number;
  preferredReligions: Religion[];
  createdAt: Date;
  updatedAt: Date;
}
```

### Connection Request Model

```typescript
interface ConnectionRequest {
  id: string;
  senderId: string;
  receiverId: string;
  status: RequestStatus; // PENDING, ACCEPTED, REJECTED
  message?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Validation Schemas

```typescript
// Zod schemas for form validation
export const basicInfoSchema = z.object({
  name: z.string().min(2).max(50),
  gender: z.enum(['MALE', 'FEMALE']),
  dateOfBirth: z.date().max(new Date()),
  religion: z.enum([
    'HINDU',
    'MUSLIM',
    'CHRISTIAN',
    'SIKH',
    'JAIN',
    'BUDDHIST',
    'OTHER',
  ]),
  caste: z.string().optional(),
});

export const additionalDetailsSchema = z.object({
  height: z.number().min(120).max(250),
  salary: z.number().min(0).optional(),
  bio: z.string().max(500).optional(),
});

export const preferencesSchema = z.object({
  minAge: z.number().min(18).max(100).optional(),
  maxAge: z.number().min(18).max(100).optional(),
  minHeight: z.number().min(120).max(250).optional(),
  maxHeight: z.number().min(120).max(250).optional(),
  preferredReligions: z.array(
    z.enum([
      'HINDU',
      'MUSLIM',
      'CHRISTIAN',
      'SIKH',
      'JAIN',
      'BUDDHIST',
      'OTHER',
    ])
  ),
});
```

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees._

### Property Reflection

After reviewing all properties identified in the prework analysis, I've identified several areas for consolidation:

**Authentication Properties (1.1, 1.2, 1.5)** can be combined into comprehensive authentication flow properties that cover registration, login, and user sync together.

**Form Persistence Properties (2.1, 2.2, 4.1, 4.2, 4.3)** can be consolidated into general form data persistence properties since they all test the same pattern of form submission → database storage.

**Connection Management Properties (6.1, 7.2, 7.3)** can be combined into connection lifecycle properties that test the full request → response flow.

**Camera Properties (3.2, 3.3, 3.4)** can be consolidated into a photo capture workflow property that tests capture → upload → save as a complete flow.

**Match Filtering Properties (5.1, 5.2, 5.4)** can be combined into comprehensive match algorithm properties.

### Correctness Properties

Property 1: Authentication creates synchronized user records
_For any_ valid email and password combination, successful Supabase authentication should result in a corresponding Prisma User record with matching UUID
**Validates: Requirements 1.1, 1.5**

Property 2: Authentication redirects based on profile completion
_For any_ authenticated user, login should redirect to dashboard if profile is complete, or to onboarding if profile is incomplete
**Validates: Requirements 1.2, 2.4**

Property 3: Form data persistence
_For any_ valid form submission in onboarding or preferences, the data should be correctly saved to the database and retrievable
**Validates: Requirements 2.1, 2.2, 4.1, 4.2, 4.3**

Property 4: Photo capture workflow
_For any_ successful photo capture, the image should be uploaded to Cloudinary and the URL saved to the user's profilePic field
**Validates: Requirements 3.2, 3.3, 3.4**

Property 5: Camera resource cleanup
_For any_ camera session, all video tracks should be stopped when the camera is no longer needed
**Validates: Requirements 3.6**

Property 6: Match filtering accuracy
_For any_ user with partner preferences, the match feed should only display opposite gender verified profiles that meet the specified age, height, and religion criteria
**Validates: Requirements 5.1, 5.2**

Property 7: Connection request uniqueness
_For any_ pair of users, only one connection request should exist between them at any time
**Validates: Requirements 6.1, 6.2**

Property 8: Connection status synchronization
_For any_ connection request status change, both sender and receiver should see the updated status in their respective connection lists
**Validates: Requirements 7.2, 7.3, 7.4**

Property 9: Server action authentication
_For any_ server action call, database operations should only execute with valid Supabase authentication
**Validates: Requirements 8.3**

Property 10: Mobile responsiveness
_For any_ screen width at or above 320px, all UI elements should remain usable and properly formatted
**Validates: Requirements 9.1, 9.4, 9.5**

## Error Handling

### Authentication Errors

- **Invalid Credentials**: Display user-friendly error messages without exposing system details
- **Session Expiry**: Automatically redirect to login with session restoration after re-authentication
- **Email Verification**: Block profile access until email is verified, with resend functionality

### Form Validation Errors

- **Client-side Validation**: Real-time feedback using Zod schemas with field-level error display
- **Server-side Validation**: Duplicate validation on server actions with graceful error responses
- **Network Errors**: Retry mechanisms with exponential backoff for transient failures

### Camera Errors

- **Permission Denied**: Clear instructions for enabling camera access with fallback messaging
- **Device Compatibility**: Graceful degradation with alternative capture methods if available
- **Upload Failures**: Retry logic for Cloudinary uploads with progress indication

### Database Errors

- **Connection Issues**: Automatic retry with user notification for persistent failures
- **Constraint Violations**: User-friendly messages for duplicate emails, invalid references
- **Transaction Failures**: Rollback mechanisms with consistent error reporting

## Testing Strategy

### Dual Testing Approach

The matrimonial platform will implement both unit testing and property-based testing to ensure comprehensive coverage:

**Unit Tests** will verify:

- Specific examples of form validation with known inputs
- Authentication flow with mock Supabase responses
- Camera capture component behavior with simulated media streams
- Error boundary behavior with controlled error conditions
- Integration points between components

**Property-Based Tests** will verify:

- Universal properties that should hold across all inputs using **fast-check** library
- Each property-based test will run a minimum of 100 iterations
- Tests will be tagged with comments referencing design document properties using format: **Feature: matrimonial-platform, Property {number}: {property_text}**

### Property-Based Testing Implementation

**Library**: fast-check (JavaScript/TypeScript property-based testing library)
**Configuration**: Minimum 100 iterations per property test
**Tagging Format**: Each test must include comment: `// **Feature: matrimonial-platform, Property X: [property description]**`

**Property Test Categories**:

1. **Authentication Properties**: Test user sync, redirects, and session validation across random valid inputs
2. **Form Persistence Properties**: Test data saving across various valid form combinations
3. **Match Algorithm Properties**: Test filtering logic across random user profiles and preferences
4. **Connection Management Properties**: Test request lifecycle across random user pairs
5. **Camera Workflow Properties**: Test photo capture and upload across simulated camera inputs

### Testing Requirements

- Each correctness property must be implemented by a single property-based test
- Unit tests complement property tests by covering specific examples and edge cases
- All tests must validate real functionality without mocks where possible
- Property tests should use smart generators that constrain to valid input spaces
- Test failures must provide clear debugging information with counterexamples

## Implementation Architecture

### Server-Client Boundary Enforcement

**Server-Side Only**:

```typescript
// lib/supabase/server.ts - Service role operations
// actions/*.ts - All database mutations
// lib/prisma.ts - Database client
```

**Client-Side Allowed**:

```typescript
// lib/supabase/client.ts - Auth operations only
// components/onboarding/CameraCapture.tsx - Camera API
// Cloudinary direct uploads
```

### State Management

**URL State (Nuqs)**:

- Onboarding step progression
- Match filtering parameters
- Connection list tabs

**Server State**:

- User profile data
- Match results
- Connection requests

**Client State**:

- Form data (React Hook Form)
- Camera capture state
- UI loading states

### Performance Considerations

**Database Optimization**:

- Indexed queries on gender and verification status
- Efficient filtering using database-level WHERE clauses
- Connection request indexing on receiver and status

**Image Optimization**:

- Cloudinary automatic optimization and responsive delivery
- WebP format with fallbacks for older browsers
- Lazy loading for match profile images

**Caching Strategy**:

- Next.js automatic static optimization for public pages
- Server action result caching where appropriate
- Client-side caching of user preferences

### Security Implementation

**Authentication Security**:

- Supabase RLS (Row Level Security) policies
- Server action authentication validation
- Secure cookie handling for sessions

**Data Protection**:

- Input sanitization using Zod validation
- SQL injection prevention through Prisma ORM
- XSS protection through React's built-in escaping

**Privacy Controls**:

- Profile visibility limited to verified users
- Connection request rate limiting
- Secure image URL generation through Cloudinary
