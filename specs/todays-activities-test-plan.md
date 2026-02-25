# Today's Activities Comprehensive Test Plan

## Application Overview

A comprehensive test plan covering all activities in the "Today's activities" section of the MyActiveHealth wellbeing platform. This includes testing Mood Check questionnaires, Learning Activities, Mindfulness Level management with progress tracking, Health Checklist with reward activities and health actions, and completed activities history. The plan ensures functional validation, user experience optimization, accessibility compliance, and integration testing across all activity types.

## Test Scenarios

### 1. Mood Check Activity Suite

**Seed:** `tests/auth.setup.ts`

#### 1.1. Complete Mood Check Successfully

**File:** `tests/activities/mood-check-completion.spec.ts`

**Steps:**
  1. Navigate to the wellbeing journey page
    - expect: The page loads successfully
    - expect: Today's activities section is visible
  2. Click on the Mood Check activity card
    - expect: Mood Check modal opens with title 'How are you feeling today?'
    - expect: Activity description shows 'Mood Check, 1 min Q&A'
    - expect: Reward information displays '5 Hearts'
    - expect: 'Begin now' button is visible
  3. Click 'Begin now' button
    - expect: User is redirected to mood assessment questionnaire
    - expect: First mood question is displayed
  4. Complete the mood assessment questionnaire
    - expect: All mood questions are answered
    - expect: Submission is successful
    - expect: Confirmation message appears
    - expect: 5 Hearts are awarded to user account
  5. Return to Today's activities section
    - expect: Mood Check activity shows as completed
    - expect: Activity card status is updated
    - expect: Rewards counter reflects new points

#### 1.2. Close Mood Check Modal

**File:** `tests/activities/mood-check-modal-close.spec.ts`

**Steps:**
  1. Navigate to Today's activities section
    - expect: Activities section loads properly
  2. Click on Mood Check activity
    - expect: Modal opens successfully
  3. Click the 'Close' (X) button
    - expect: Modal closes without starting activity
    - expect: User returns to activities page
    - expect: No progress is saved

#### 1.3. Mood Check Validation Tests

**File:** `tests/activities/mood-check-validation.spec.ts`

**Steps:**
  1. Access Mood Check when already completed today
    - expect: Activity shows as completed
    - expect: Appropriate message indicates completion
    - expect: Option to view previous response may be available
  2. Attempt to access Mood Check with poor network connectivity
    - expect: Appropriate error handling
    - expect: User receives feedback about connectivity issues
    - expect: Option to retry is provided

### 2. Learning Activity Suite

**Seed:** `tests/auth.setup.ts`

#### 2.1. Complete Learning Activity Successfully

**File:** `tests/activities/learning-activity-completion.spec.ts`

**Steps:**
  1. Navigate to Today's activities section
    - expect: Learning Activity card displays 'Manage Stress for Your Heart'
    - expect: Shows 'Article (1 min read)'
    - expect: 5 Hearts reward is indicated
  2. Click on Learning Activity card
    - expect: Modal opens with article title
    - expect: 'Begin now' button is available
    - expect: Activity type and duration are clearly displayed
  3. Click 'Begin now' button
    - expect: Article content loads successfully
    - expect: Reading interface is user-friendly
    - expect: Progress tracking is visible if applicable
  4. Read through the entire article
    - expect: Content is accessible and readable
    - expect: All sections load properly
    - expect: Completion tracking works correctly
  5. Complete the article reading activity
    - expect: Completion is registered
    - expect: 5 Hearts are awarded
    - expect: Activity shows as completed in Today's activities

#### 2.2. Learning Activity Content Validation

**File:** `tests/activities/learning-activity-content.spec.ts`

**Steps:**
  1. Open different learning activities throughout the week
    - expect: Content varies appropriately
    - expect: All articles are accessible
    - expect: Reading times are accurate
  2. Test article content formatting
    - expect: Text is properly formatted
    - expect: Images load correctly if present
    - expect: Content is mobile-responsive

#### 2.3. Learning Activity Accessibility

**File:** `tests/activities/learning-activity-accessibility.spec.ts`

**Steps:**
  1. Navigate article using keyboard only
    - expect: All elements are keyboard accessible
    - expect: Focus indicators are visible
    - expect: Reading flow is logical
  2. Test with screen reader compatibility
    - expect: Content is properly structured for screen readers
    - expect: Alternative text is provided for images
    - expect: Headings are hierarchical

### 3. Mindfulness Level Management Suite

**Seed:** `tests/auth.setup.ts`

#### 3.1. View Mindfulness Progress Tracking

**File:** `tests/activities/mindfulness-progress-view.spec.ts`

**Steps:**
  1. Click on 'Restart Mindfulness Level' activity
    - expect: Modal opens showing progress '0 out of 3'
    - expect: Goal description shows '5-10 min of mindful activities, 3 times a week for 1 week'
    - expect: Calendar view displays current week
    - expect: Milestone marker is visible on day 19
  2. Examine the weekly calendar interface
    - expect: Current week is highlighted
    - expect: Days of the week are clearly labeled
    - expect: Progress indicators are intuitive
    - expect: Milestone day is clearly marked

#### 3.2. Restart Mindfulness Challenge

**File:** `tests/activities/mindfulness-restart.spec.ts`

**Steps:**
  1. Access Mindfulness Level activity with incomplete progress
    - expect: Current progress is accurately displayed
    - expect: 'Ready to try again?' section is visible
    - expect: 'Try again this week' button is available
  2. Click 'Try again this week' button
    - expect: Challenge restarts successfully
    - expect: Progress counter resets to 0
    - expect: New week timeline begins
    - expect: User receives confirmation of restart

#### 3.3. Mindfulness Information Access

**File:** `tests/activities/mindfulness-info.spec.ts`

**Steps:**
  1. Click 'What counts as mindful activities?' link
    - expect: Information modal or page opens
    - expect: Clear explanation of qualifying activities
    - expect: Examples are provided
    - expect: Duration requirements are specified
  2. Review mindfulness activity guidelines
    - expect: Requirements are clearly stated
    - expect: Time commitments are explained
    - expect: Activity suggestions are helpful

#### 3.4. Mindfulness Level Requirements

**File:** `tests/activities/mindfulness-requirements.spec.ts`

**Steps:**
  1. Test when 'Level up requirement not met' status
    - expect: Status message is clear
    - expect: Requirements for level up are explained
    - expect: User understands next steps
  2. Verify requirement validation logic
    - expect: System correctly tracks completion
    - expect: Level up occurs when requirements are met
    - expect: Progress persists across sessions

### 4. Health Checklist Comprehensive Suite

**Seed:** `tests/auth.setup.ts`

#### 4.1. Health Checklist Navigation and Overview

**File:** `tests/health-checklist/navigation.spec.ts`

**Steps:**
  1. Click on Health Checklist activity from Today's activities
    - expect: Navigation to Health Checklist page
    - expect: URL updates to '/wellbeing/my-health-action/?from=journey'
    - expect: Page title shows 'Health Checklist'
    - expect: Two main tabs are visible: 'Reward Activities' and 'Health Actions'
  2. Verify Health Checklist page header information
    - expect: '19 activities available' message is accurate
    - expect: 'Your path to better habits' description is displayed
    - expect: Back button is functional

#### 4.2. Reward Activities Tab Testing

**File:** `tests/health-checklist/reward-activities.spec.ts`

**Steps:**
  1. Explore Reward Activities tab (default selected)
    - expect: Tab is active by default
    - expect: Header shows 'Complete tasks and earn rewards'
    - expect: Description explains reward system
    - expect: Filter options 'Show: Active' and 'Sort: Default' are available
  2. Review all available reward activities
    - expect: Learning activities (5 points each for onboarding)
    - expect: Mental Health Check-In (75 points)
    - expect: Health screenings (1,500 points each): Dental Exam, Vision Exam, Immunization
    - expect: Biometric Screening (1,500 points)
    - expect: Wellness activities with varying rewards
    - expect: Challenge activities (50-3,000 points)
    - expect: All activities show due dates (July 31, 2026)
  3. Test filtering and sorting functionality
    - expect: 'Show: Active' filter works correctly
    - expect: 'Sort: Default' provides logical ordering
    - expect: Filters update the activity list appropriately
  4. Click on individual reward activities
    - expect: Each activity opens detailed information
    - expect: Point values are clearly displayed
    - expect: Reward types (Gift Cards, Health Savings Account, etc.) are specified
    - expect: Action buttons are functional

#### 4.3. Health Actions Tab Testing

**File:** `tests/health-checklist/health-actions.spec.ts`

**Steps:**
  1. Switch to Health Actions tab
    - expect: Tab becomes active
    - expect: URL updates to include '&hcSelectedTab=1'
    - expect: Header shows 'Improve your Health'
    - expect: Description mentions 'MyHealth100 score'
  2. Review Health Actions content
    - expect: When no actions available: appropriate message is displayed
    - expect: Message states 'You have no active health actions available right now. Check back soon for more.'
    - expect: Visual indicator (image) supports the message
  3. Test dynamic Health Actions loading
    - expect: Actions load based on user's health profile
    - expect: Personalized recommendations appear when available
    - expect: Actions are prioritized appropriately

#### 4.4. Health Checklist Activity Completion Workflow

**File:** `tests/health-checklist/activity-completion.spec.ts`

**Steps:**
  1. Select a low-point activity (e.g., Learning about Explore - 5 points)
    - expect: Activity details open
    - expect: Requirements are clear
    - expect: Completion steps are outlined
  2. Complete the selected activity
    - expect: Progress is tracked
    - expect: Points are awarded correctly
    - expect: Activity status updates to completed
  3. Verify reward redemption process
    - expect: Earned points are available for redemption
    - expect: Reward options are presented
    - expect: Redemption process is straightforward

#### 4.5. High-Value Health Screening Activities

**File:** `tests/health-checklist/health-screenings.spec.ts`

**Steps:**
  1. Access high-value activities (Dental Exam, Vision Exam, etc.)
    - expect: 1,500 point values are displayed
    - expect: Clear instructions for completion
    - expect: External provider information if applicable
  2. Test health screening completion validation
    - expect: Verification process is clear
    - expect: Documentation requirements are specified
    - expect: Approval workflow is transparent

#### 4.6. Challenge Activities Testing

**File:** `tests/health-checklist/challenges.spec.ts`

**Steps:**
  1. Explore Personal Challenge activity (50 points)
    - expect: Challenge options are available
    - expect: Difficulty levels are appropriate
    - expect: Personal goals can be set
  2. Test Team Challenge activities (3,000 points for joining, 75 for completing)
    - expect: Team formation process works
    - expect: Challenge tracking is functional
    - expect: Team member communication is enabled

### 5. Completed Activities Suite

**Seed:** `tests/auth.setup.ts`

#### 5.1. View Completed Activities History

**File:** `tests/activities/completed-history.spec.ts`

**Steps:**
  1. Click 'See Completed Activities' button
    - expect: Modal opens showing completed activities
    - expect: Historical activities are listed with completion dates
    - expect: Activities include: Daily check-in, Pathway started, Registration Done
  2. Review completed activity details
    - expect: Completion dates are accurate
    - expect: Activity names are descriptive
    - expect: Chronological ordering is maintained
  3. Close completed activities modal
    - expect: Modal closes properly
    - expect: User returns to main activities view

#### 5.2. Activity Completion Tracking

**File:** `tests/activities/completion-tracking.spec.ts`

**Steps:**
  1. Complete an activity and verify it appears in completed list
    - expect: Recently completed activity appears in history
    - expect: Completion timestamp is accurate
    - expect: Activity details are preserved

### 6. Cross-Activity Integration Suite

**Seed:** `tests/auth.setup.ts`

#### 6.1. Rewards System Integration

**File:** `tests/integration/rewards-integration.spec.ts`

**Steps:**
  1. Complete multiple activities and track cumulative rewards
    - expect: Rewards counter updates correctly
    - expect: Points accumulate properly
    - expect: Reward levels affect available activities

#### 6.2. Activity Availability Logic

**File:** `tests/integration/activity-availability.spec.ts`

**Steps:**
  1. Test activity refresh and availability updates
    - expect: Daily activities refresh appropriately
    - expect: Completed activities become unavailable
    - expect: New activities appear as scheduled

#### 6.3. Navigation and User Flow

**File:** `tests/integration/navigation-flow.spec.ts`

**Steps:**
  1. Navigate between all activity types
    - expect: Transitions are smooth
    - expect: Data persistence across navigation
    - expect: Back button functionality works consistently

#### 6.4. Responsive Design and Mobile Experience

**File:** `tests/integration/responsive-design.spec.ts`

**Steps:**
  1. Test all activities on mobile viewport
    - expect: Activities are accessible on mobile devices
    - expect: Touch interactions work properly
    - expect: Content is appropriately sized
