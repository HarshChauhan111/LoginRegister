# 🎨 UI Design Overview

## Screen Designs

### 1. Login Screen (`/login`)

```
┌─────────────────────────────┐
│                             │
│                             │
│       Welcome Back          │
│   Sign in to continue       │
│                             │
│   ┌─────────────────────┐   │
│   │ Email               │   │
│   │ [input field]       │   │
│   └─────────────────────┘   │
│                             │
│   ┌─────────────────────┐   │
│   │ Password            │   │
│   │ [input field]       │   │
│   └─────────────────────┘   │
│                             │
│   ┌─────────────────────┐   │
│   │     Sign In         │   │
│   └─────────────────────┘   │
│                             │
│ Don't have an account?      │
│      [Sign Up]              │
│                             │
└─────────────────────────────┘
```

**Features:**
- Centered content with spacious layout
- Blue primary button (#007AFF)
- Smooth keyboard handling
- Loading spinner on submit
- Error alerts

---

### 2. Register Screen (`/register`)

```
┌─────────────────────────────┐
│                             │
│    Create Account           │
│  Sign up to get started     │
│                             │
│   ┌─────────────────────┐   │
│   │ Full Name           │   │
│   │ [input field]       │   │
│   └─────────────────────┘   │
│                             │
│   ┌─────────────────────┐   │
│   │ Email               │   │
│   │ [input field]       │   │
│   └─────────────────────┘   │
│                             │
│   ┌─────────────────────┐   │
│   │ Password            │   │
│   │ [input field]       │   │
│   └─────────────────────┘   │
│                             │
│   ┌─────────────────────┐   │
│   │ Confirm Password    │   │
│   │ [input field]       │   │
│   └─────────────────────┘   │
│                             │
│   ┌─────────────────────┐   │
│   │     Sign Up         │   │
│   └─────────────────────┘   │
│                             │
│ Already have an account?    │
│      [Sign In]              │
│                             │
└─────────────────────────────┘
```

**Features:**
- 4 input fields with validation
- Password matching check
- Success confirmation dialog
- Auto-redirect to login

---

### 3. Profile Screen (`/profile`)

```
┌─────────────────────────────┐
│        < Profile            │ ← Header
├─────────────────────────────┤
│                             │
│         ┌───────┐           │
│         │   J   │           │ ← Avatar (user initial)
│         └───────┘           │
│                             │
│       John Doe              │ ← Name
│   john@example.com          │ ← Email
│                             │
├─────────────────────────────┤
│                             │
│  Account Information        │
│                             │
│  ┌─────────────────────┐    │
│  │ User ID             │    │
│  │ 507f1f77bcf86cd...  │    │
│  │─────────────────────│    │
│  │ Name                │    │
│  │ John Doe            │    │
│  │─────────────────────│    │
│  │ Email               │    │
│  │ john@example.com    │    │
│  └─────────────────────┘    │
│                             │
│  ┌─────────────────────┐    │
│  │   Edit Profile      │    │
│  └─────────────────────┘    │
│                             │
│  ┌─────────────────────┐    │
│  │  Change Password    │    │
│  └─────────────────────┘    │
│                             │
│  ┌─────────────────────┐    │
│  │     Logout          │    │ ← Red text
│  └─────────────────────┘    │
│                             │
└─────────────────────────────┘
```

**Features:**
- User avatar with initial
- Info cards with clean layout
- Pull-to-refresh
- Logout confirmation
- Protected route

---

### 4. Home Screen (Updated)

**When Not Authenticated:**
```
┌─────────────────────────────┐
│      Welcome!               │
│                             │
│  Authentication             │
│  Get started by creating    │
│  an account or logging in   │
│                             │
│  ┌──────┐    ┌──────┐       │
│  │Login │    │Register│      │
│  └──────┘    └──────┘       │
│                             │
└─────────────────────────────┘
```

**When Authenticated:**
```
┌─────────────────────────────┐
│  Welcome, John Doe!         │
│                             │
│  Authentication             │
│  You are logged in!         │
│  Visit your profile to      │
│  view your information      │
│                             │
│  ┌─────────────────────┐    │
│  │   View Profile      │    │
│  └─────────────────────┘    │
│                             │
└─────────────────────────────┘
```

---

## Color Palette

```
Primary Blue:    #007AFF
Text Dark:       #1a1a1a
Text Light:      #666
Text Gray:       #999
Background:      #fff
Secondary BG:    #f5f5f5
Border:          #e0e0e0
Success:         #34C759
Error:           #FF3B30
```

## Typography

- **Title:** 32px, Bold
- **Subtitle:** 18px, SemiBold
- **Body:** 16px, Regular
- **Label:** 14px, SemiBold
- **Small:** 14px, Regular

## Spacing

- **Container Padding:** 24px
- **Input Margin:** 20px
- **Button Padding:** 16px
- **Border Radius:** 12px
- **Avatar Size:** 100px

## Components

### Input Fields
- Background: #f5f5f5
- Border: 1px solid #e0e0e0
- Padding: 16px
- Border Radius: 12px
- Font Size: 16px

### Buttons
- Primary: #007AFF with shadow
- Height: Auto (16px padding)
- Border Radius: 12px
- Font: 16px, SemiBold
- Disabled: #99c9ff (lighter blue)

### Cards
- Background: #fff
- Shadow: 0 2px 4px rgba(0,0,0,0.1)
- Border Radius: 12px
- Padding: 16px

### Avatar
- Size: 100x100px
- Border Radius: 50px (circle)
- Background: #007AFF
- Text: 40px, Bold, White
- Shadow: 0 4px 8px rgba(0,122,255,0.3)

## Interaction States

### Loading
- Spinner: ActivityIndicator with #007AFF
- Button: Disabled state with lighter color
- Full-screen: Centered spinner

### Error
- Alert dialog with native styling
- Red text for destructive actions
- Clear error messages

### Success
- Alert dialog with confirmation
- Green checkmark (future enhancement)
- Auto-dismiss after action

### Empty State
- Centered message
- Icon (future enhancement)
- Action button

## Animations

- **Keyboard:** Smooth push up on focus
- **Transitions:** Default React Navigation fade
- **Pull-to-Refresh:** Native iOS/Android spinner
- **Button Press:** Subtle opacity change (0.8)

## Accessibility

- ✅ High contrast text
- ✅ Large touch targets (44px min)
- ✅ Clear labels
- ✅ Error messages
- ✅ Loading states
- 🔄 Screen reader support (future)
- 🔄 Dynamic type support (future)

## Responsive Design

- ✅ Keyboard avoiding view
- ✅ ScrollView for small screens
- ✅ Flexible layouts
- ✅ Safe area insets
- ✅ Platform-specific styling

## Platform Differences

### iOS
- Uses `localhost` for API
- Native alert styling
- Smooth animations
- Bottom sheet for alerts

### Android
- Uses `10.0.2.2` for API
- Material Design alerts
- Standard animations
- Dialog alerts

## Design System Notes

This design follows:
- **iOS Human Interface Guidelines** for navigation and gestures
- **Material Design** principles for Android compatibility
- **WCAG 2.1** for accessibility (partial)
- **React Native best practices** for performance

## Future Enhancements

- [ ] Dark mode support
- [ ] Custom illustrations
- [ ] Micro-interactions
- [ ] Skeleton loaders
- [ ] Toast notifications
- [ ] Bottom sheets
- [ ] Floating action buttons
- [ ] Onboarding slides
- [ ] Empty states with icons
- [ ] Loading skeletons
