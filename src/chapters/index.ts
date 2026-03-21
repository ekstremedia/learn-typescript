import { Chapter } from '../types/index.ts';
import { demoChapter } from './_demo.ts';
import { interfacesChapter } from './interfaces.ts';
import { functionsChapter } from './functions.ts';
import { unionsChapter } from './unions.ts';
import { narrowingChapter } from './narrowing.ts';
import { genericsChapter } from './generics.ts';
import { utilityTypesChapter } from './utility-types.ts';
import { classesChapter } from './classes.ts';
import { modulesChapter } from './modules.ts';
import { asyncChapter } from './async.ts';

export const chapters: Chapter[] = [
  demoChapter,
  interfacesChapter,
  functionsChapter,
  unionsChapter,
  narrowingChapter,
  genericsChapter,
  utilityTypesChapter,
  classesChapter,
  modulesChapter,
  asyncChapter,
];
