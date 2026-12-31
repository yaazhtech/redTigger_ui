import React from 'react';
import { View, Text, Linking } from 'react-native';
import ScreenLayout from '../components/ScreenLayout';
import { Card, SectionTitle, Bullets, Link, s } from '../components/ui';
import useGo from '../hooks/useGo';

const EMAIL = 'business@yaazhtech.com';
const mail = (subject: string) =>
  Linking.openURL(`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`);

type Section = { title: string; text?: string; items?: string[] };

function Page({ title, intro, sections, children }: {
  title: string; intro: string; sections: Section[]; children?: React.ReactNode;
}) {
  return (
    <ScreenLayout>
      <SectionTitle title={title} />
      <View style={{ gap: 12, maxWidth: 760 }}>
        <Text style={s.body}>{intro}</Text>
        {sections.map((x) => (
          <Card key={x.title} style={{ padding: 20 }}>
            <Text style={s.title}>{x.title}</Text>
            {x.text && <Text style={[s.body, { marginTop: 6 }]}>{x.text}</Text>}
            {x.items && <Bullets items={x.items} />}
          </Card>
        ))}
        {children}
      </View>
    </ScreenLayout>
  );
}

export function PrivacyScreen() {
  const go = useGo();
  return (
    <Page
      title="Privacy policy"
      intro="This policy explains how the Red Tigers app and website handle your personal data. Last updated: 29 December 2026."
      sections={[
        { title: 'Who is responsible', text: `Red Tigers Tech & Sports Network (e.V. in formation), Wiesbaden, Germany. Contact: ${EMAIL}` },
        { title: 'Data we collect', items: [
          'Name, email address, phone number and date of birth',
          'Postal address',
          'Occupation, employer, job title or university details',
          'Your interests, cricket experience and any message you send with your application',
          'Membership status, payment method, payment reference and transaction ID',
          'Your newsletter choice and when you accepted this policy and the statutes',
        ] },
        { title: 'Why we use it', items: [
          'To process your membership application and manage your membership',
          'To send one-time login and registration codes',
          'To record membership fee payments',
          'To send the newsletter, only if you chose it',
        ] },
        { title: 'Legal basis', text: 'We process data to carry out your membership (Art. 6(1)(b) GDPR), to meet legal duties (Art. 6(1)(c)) and, for the newsletter, with your consent (Art. 6(1)(a)). You can withdraw consent at any time.' },
        { title: 'Where it is stored and who receives it', text: 'We use Amazon Web Services to store data and send email. Data may be processed in the United States. We do not sell your data. The app shows no advertising and uses no advertising trackers.' },
        { title: 'On your device', text: 'The app stores your login token on your device so that you stay signed in.' },
        { title: 'How long we keep it', text: 'We keep your data while you are a member or your application is open. Records that German tax or commercial law requires are kept for the legal period.' },
        { title: 'Your rights', text: 'You can ask to see, correct, delete or receive a copy of your data, and you can object to or restrict its use. You can also complain to the data protection authority in Hesse.' },
      ]}
    >
      <Link label="How to delete your account" onPress={() => go('DeleteAccount')} />
      <Link label="Contact support" onPress={() => go('Support')} />
    </Page>
  );
}

export function DeleteAccountScreen() {
  const go = useGo();
  return (
    <Page
      title="Delete your account"
      intro="You can ask us to delete your Red Tigers account and the data linked to it."
      sections={[
        { title: 'How to request deletion', items: [
          `Email ${EMAIL} from the address registered to your account`,
          'Use the subject "Delete my account"',
          'We confirm your request and delete the account within 30 days',
        ] },
        { title: 'What is deleted', text: 'Your login, name, email address, phone number, date of birth, address, occupation details and membership application.' },
        { title: 'What may be kept', text: 'Payment and accounting records that German law requires us to keep, only for the legal period.' },
        { title: 'Ending your membership', text: 'Ending a membership follows the statutes. This does not limit your right to ask us to delete your data.' },
      ]}
    >
      <Link label="Email a deletion request" onPress={() => mail('Delete my account')} />
      <Link label="Read the privacy policy" onPress={() => go('Privacy')} />
    </Page>
  );
}

export function SupportScreen() {
  const go = useGo();
  return (
    <Page
      title="Support"
      intro="Need help with the Red Tigers app? Email us and tell us what happened."
      sections={[
        { title: 'Contact us', text: EMAIL },
        { title: 'I did not receive my login code', text: 'Check your spam folder and that you used your registered email. A code is valid for 10 minutes, so wait before requesting another.' },
        { title: 'I cannot log in', text: 'Login works for active members whose fee is recorded as paid. Email us if your payment is not showing.' },
      ]}
    >
      <Link label="Email support" onPress={() => mail('Red Tigers app support')} />
      <Link label="Delete your account" onPress={() => go('DeleteAccount')} />
      <Link label="Read the privacy policy" onPress={() => go('Privacy')} />
    </Page>
  );
}