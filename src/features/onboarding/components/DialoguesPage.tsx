import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';

import { PageCopy } from './PageCopy';
import { ShowcaseCard } from './ShowcaseCard';

const hall = require('../../../../assets/images/app/sherro-hall.png');

export function DialoguesPage() {
  return (
    <>
      <ShowcaseCard image={hall} aspectRatio={399 / 501}>
        <View style={styles.quote}>
          <AppText variant="caption" color="secondary">
            ICONIC SOUNDBOARD
          </AppText>
          <AppText variant="cardTitle">
            "Jo tumhara sapna hai, mera Tuesday hai."
          </AppText>
        </View>
      </ShowcaseCard>
      <PageCopy
        title="DIALOGUES, AURA & DAILY FUN"
        body="Play Sherro Bhai's viral cartoon dialogues, spin the Aura Meter, and recharge lifelines with quick rewarded bonuses."
      />
    </>
  );
}

const styles = StyleSheet.create({ quote: { flex: 1 } });
