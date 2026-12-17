# Roles patch – copy into your project root (keeps the same paths)

NEW files (25): src/auth/*, src/services/backend/*, src/utils/{errors,events}.ts,
  src/hooks/{useLoad,useNavItems}.ts, src/components/{Field,RoleBadge,AuthForm,MembershipStatusCard}.tsx,
  src/components/admin/*, src/screens/{Login,Register,Account,MemberArea,Admin}Screen.tsx,
  supabase/schema.sql, .env.example

OVERWRITE (8 files): App.tsx, src/types/index.ts, src/navigation/index.tsx, src/components/Header.tsx,
  src/components/EventCard.tsx, src/screens/{Events,Membership,More}Screen.tsx

DELETE: src/services/membership.ts (replaced by the backend + MembershipStatusCard)

Install packages:
  npx expo install @supabase/supabase-js @react-native-async-storage/async-storage react-native-url-polyfill
Run:
  npx expo start -c
Demo mode (no keys): admin@redtigers.test/admin123, member@redtigers.test/member123, user@redtigers.test/user123
Real backend: run supabase/schema.sql in Supabase, copy .env.example -> .env and fill in the keys.
