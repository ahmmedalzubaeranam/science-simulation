import React from 'react';
import type { Experiment } from './types';
import { LeafIcon, PaintbrushIcon, MountainIcon } from './components/icons';

export const EXPERIMENTS: Experiment[] = [
  {
    id: 'plant-growth',
    title: 'উদ্ভিদের বৃদ্ধি',
    titleEn: 'Plant Growth',
    icon: <LeafIcon className="w-6 h-6" />,
    description: 'দেখুন কিভাবে বীজ থেকে একটি গাছ জন্মায়।',
    descriptionEn: 'See how a plant grows from a seed.',
    simulationType: 'PLANT_GROWTH',
    explanation: 'সালোকসংশ্লেষণ একটি প্রক্রিয়া যেখানে গাছ নিজের খাদ্য তৈরি করে। গাছ সূর্য থেকে আলো, মাটি থেকে পানি আর বাতাস থেকে কার্বন ডাই অক্সাইড ব্যবহার করে। গাছের পাতায় থাকা সবুজ ক্লোরোফিল এই কাজে সাহায্য করে।',
    explanationEn: 'Photosynthesis is how plants make their own food. They use light from the sun, water from the soil, and carbon dioxide from the air. The green chlorophyll in their leaves helps with this process.',
    project: 'একটি ছোট টবে কিছু মটরশুঁটি বা ছোলার বীজ লাগাও। প্রতিদিন অল্প পানি দাও আর সূর্যের আলোতে রাখো। কয়েকদিন পর দেখবে কিভাবে ছোট চারা বের হয় এবং আস্তে আস্তে বড় হয়।',
    projectEn: 'Plant some bean or pea seeds in a small pot with soil. Water it a little every day and keep it in the sunlight. In a few days, you\'ll see a small sprout come out and watch it grow.',
  },
  {
    id: 'color-mixing',
    title: 'রঙের মিশ্রণ',
    titleEn: 'Color Mixing',
    icon: <PaintbrushIcon className="w-6 h-6" />,
    description: 'মৌলিক রং মিশিয়ে নতুন রং তৈরি করুন।',
    descriptionEn: 'Create new colors by mixing primary colors.',
    simulationType: 'COLOR_MIXING',
    explanation: 'তিনটি মৌলিক রং হলো **লাল, হলুদ এবং নীল**। এই রংগুলো অন্য কোনো রং মিশিয়ে তৈরি করা যায় না। কিন্তু এই তিনটি রং একে অপরের সাথে মিশিয়ে আমরা নতুন নতুন গৌণ রং তৈরি করতে পারি।\n* লাল + হলুদ = কমলা\n* হলুদ + নীল = সবুজ\n* নীল + লাল = বেগুনি',
    explanationEn: 'The three primary colors are **red, yellow, and blue**. You can\'t make these colors by mixing others. But, by mixing these three colors, we can create new, secondary colors.\n* Red + Yellow = Orange\n* Yellow + Blue = Green\n* Blue + Red = Purple',
    project: 'সাদা কাগজে জলরং দিয়ে একটি রঙের চাকা তৈরি করো। প্রথমে তিনটি মৌলিক রং দিয়ে শুরু করো। তারপর তাদের মিশিয়ে কমলা, সবুজ এবং বেগুনি রং তৈরি করে চাকাটি সম্পূর্ণ করো।',
    projectEn: 'Create a color wheel on a white piece of paper using watercolors. Start with the three primary colors. Then, mix them to create orange, green, and purple to complete your wheel.',
  },
  {
    id: 'volcano',
    title: 'আগ্নেয়গিরি',
    titleEn: 'Volcano',
    icon: <MountainIcon className="w-6 h-6" />,
    description: 'একটি নিরাপদ আগ্নেয়গিরির অগ্ন্যুৎপাত ঘটান।',
    descriptionEn: 'Create a safe volcanic eruption.',
    simulationType: 'VOLCANO',
    explanation: 'আগ্নেয়গিরি হলো পাহাড়ের মতো যার ভেতর থেকে গরম, গলিত পাথর (**ম্যাগমা**) বেরিয়ে আসে। যখন এই ম্যাগমা ভূপৃষ্ঠের বাইরে চলে আসে, তখন তাকে **লাভা** বলা হয়। গ্যাসের চাপের কারণে এই অগ্ন্যুৎপাত ঘটে।',
    explanationEn: 'A volcano is like a mountain that has an opening where hot, melted rock (**magma**) comes out from inside the Earth. When this magma comes to the surface, it\'s called **lava**. The eruption happens because of gas pressure.',
    project: 'একটি ছোট বোতলের চারপাশে মাটি বা কাদা দিয়ে আগ্নেয়গিরির মতো বানাও। বোতলের ভেতরে এক চামচ বেকিং সোডা দাও। এরপর সাবধানে অল্প ভিনেগার ঢেলে দাও আর দেখবে কিভাবে ফেনা উঠে অগ্ন্যুৎপাতের মতো হয়!',
    projectEn: 'Build a volcano shape around a small plastic bottle using clay or mud. Put a spoonful of baking soda inside the bottle. Then, carefully pour in some vinegar and watch it foam up and erupt like a real volcano!',
  },
];