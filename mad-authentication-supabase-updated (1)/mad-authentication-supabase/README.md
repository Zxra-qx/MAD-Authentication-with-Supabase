# MAD Authentication with Supabase

## Project Overview

This project is a mobile application built using Expo and React Native. Supabase Auth is used to provide user authentication. The application is designed to support sign-up, sign-in, sign-out, protected navigation, and session management.

## Technologies Used

- Expo
- React Native
- TypeScript
- Expo Router
- Supabase
- React Hook Form
- Zod
- AsyncStorage

## Installation and Setup

1. Clone or download the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Install the required dependencies:

   `npm install`

4. Create a `.env` file in the root project folder using `.env.example` as a reference.
5. Enter the Supabase Project URL and anon key.
6. Start the application:

   `npx expo start`

7. Press W to open the application in a web browser or use Expo Go on a mobile device.

## Supabase Setup

A Supabase project was created and configured for email and password authentication.

The Supabase client is located in `src/lib/supabase.ts`.

The following environment variables are required:

- EXPO_PUBLIC_SUPABASE_URL
- EXPO_PUBLIC_SUPABASE_ANON_KEY

The actual values are shared privately with team members and are not included in the GitHub repository.

## Security and Configuration

- Supabase configuration is stored in a local `.env` file.
- The `.env` file is excluded from GitHub using `.gitignore`.
- An `.env.example` file is provided as a configuration template.
- Supabase configuration values are not hardcoded into the source code.
- AsyncStorage is configured to support persistent authentication sessions on mobile devices.

## Testing

A temporary test screen was created to verify the connection between the Expo application and Supabase.

Full authentication testing will be completed after the sign-up, sign-in, sign-out, and protected navigation features are integrated.

## Test Accounts

Test accounts will be added or registered during authentication testing.