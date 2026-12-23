#!/usr/bin/env node
/**
 * npm run gen -- component <Name> [feature]
 * npm run gen -- screen <Name> <feature>
 * npm run gen -- dialogue <trigger> "Line with {prize}"
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const [kind, a, b] = process.argv.slice(2);

function fail(message) {
  console.error(message);
  process.exit(1);
}

function write(file, content) {
  const full = path.join(root, file);
  if (fs.existsSync(full)) {
    fail(`${file} already exists`);
  }
  fs.mkdirSync(path.dirname(full), {recursive: true});
  fs.writeFileSync(full, content);
  console.log(`created ${file}`);
}

const isPascal = name => /^[A-Z][A-Za-z0-9]*$/.test(name || '');
const isFeature = name => /^[a-z][A-Za-z0-9]*$/.test(name || '');

if (kind === 'component') {
  if (!isPascal(a) || (b && !isFeature(b))) {
    fail('Usage: gen component <PascalName> [feature]');
  }
  const dir = b ? `src/features/${b}/components` : 'src/components/ui';
  write(
    `${dir}/${a}.tsx`,
    `import React from 'react';
import {StyleSheet, View} from 'react-native';

import {AppText} from '@/components/ui';
import {spacing, useTheme} from '@/theme';

type Props = {title: string};

export function ${a}({title}: Props) {
  const {colors} = useTheme();
  return (
    <View style={[styles.root, {backgroundColor: colors.surfaceContainer}]}>
      <AppText variant="label">{title}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({root: {padding: spacing.lg}});
`,
  );
  if (!b) {
    fs.appendFileSync(path.join(root, dir, 'index.ts'), `export * from './${a}';\n`);
  }
} else if (kind === 'screen') {
  if (!isPascal(a) || !isFeature(b)) {
    fail('Usage: gen screen <PascalName> <feature>');
  }
  write(
    `src/features/${b}/screens/${a}Screen.tsx`,
    `import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import React from 'react';

import type {RootStackParamList} from '@/app/navigation/types';
import {AppButton, AppText, Screen} from '@/components/ui';

export function ${a}Screen({navigation}: NativeStackScreenProps<RootStackParamList, '${a}'>) {
  return (
    <Screen>
      <AppText variant="displayMd">${a}</AppText>
      <AppButton label="Back" variant="outline" onPress={() => navigation.goBack()} />
    </Screen>
  );
}
`,
  );
  console.log(`Next: add "${a}" to src/app/navigation/types.ts and RootNavigator.tsx`);
} else if (kind === 'dialogue') {
  const file = path.join(root, 'src/features/dialogue/data/lines.ts');
  const source = fs.readFileSync(file, 'utf8');
  const marker = `// gen:${a}\n`;
  if (!b || !source.includes(marker)) {
    const triggers = [...source.matchAll(/\/\/ gen:(\w+)/g)].map(m => m[1]);
    fail(`Usage: gen dialogue <${triggers.join('|')}> "Line"`);
  }
  const line = `'${b.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}',\n      `;
  fs.writeFileSync(file, source.replace(marker, () => line + marker));
  console.log(`added line to "${a}"`);
} else {
  fail('Usage: gen <component|screen|dialogue> ...');
}
