// src/types/template.ts
export interface Template {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  category: string;
  style: string;
  heroBgImage?: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  slug: string;
  icon?: any;
}

export interface TemplateSEO {
  title: string;
  description: string;
  openGraph?: {
    title?: string;
    description?: string;
    images?: string[];
  };
}

export interface TemplateSEOConfig {
  [templateId: string]: TemplateSEO;
}

export interface TemplatePageContent {
  pageTitle: string;
  pageSubtitle: string;
}

export interface TemplatePageContentConfig {
  [templateId: string]: TemplatePageContent;
}

interface BaseTemplateInput {
  label: string;
  placeholder: string;
}

export interface SingleTemplateInput extends BaseTemplateInput {
  type: 'brand_name' | 'description';
}

interface MultiTemplateInput1 {
  type: 'multi_1';
  fields: {
    brandName: BaseTemplateInput;
    mainItem: BaseTemplateInput;
    logoDescription: BaseTemplateInput;
    nameColorGradient: BaseTemplateInput;
    nameEffects: BaseTemplateInput;
    logoOutline: BaseTemplateInput;
  }
}

interface MultiTemplateInput2 {
  type: 'multi_2';
  fields: {
    brandName: BaseTemplateInput;
    mainItem: BaseTemplateInput;
    schemeColor: BaseTemplateInput;
  }
}

interface MultiTemplateInput3 {
  type: 'multi_3';
  fields: {
    bandType: BaseTemplateInput;
    bandName: BaseTemplateInput;
    fontStyle: BaseTemplateInput;
    mainItem: BaseTemplateInput;
  }
}

interface MultiTemplateInput4 {
  type: 'multi_4';
  fields: {
    mainItem: BaseTemplateInput;
    brandName: BaseTemplateInput;
  }
}

interface MultiTemplateInput5 {
  type: 'multi_5';
  fields: {
    sport: BaseTemplateInput;
    teamName: BaseTemplateInput;
    mainColor: BaseTemplateInput;
    secondaryColor: BaseTemplateInput;
    mascot: BaseTemplateInput;
    backgroundColor: BaseTemplateInput;
  }
}

type TemplateInput = SingleTemplateInput | MultiTemplateInput1 | MultiTemplateInput2 | MultiTemplateInput3 | MultiTemplateInput4;

interface TemplateConfig extends Template {
  input: TemplateInput;
  pageContent: {
    pageTitle: string;
    pageSubtitle: string;
    generateTitle: string;
    generateDescription: string;
    generateTip: string;
    recentTitle: string;
    recentDescription: string;
    relatedTitle?: string;
    relatedDescription?: string;
  };
  successStory?: {
    title: string;
    description: string;
    content: string;
    customer?: {
      name: string;
      role: string;
      quote: string;
    };
  };
  advantages?: {
    title: string;
    description: string;
    points: Array<{
      title: string;
      description: string;
    }>;
  };
  useCases?: {
    title: string;
    description: string;
    cases: Array<{
      title: string;
      description: string;
    }>;
  };
  relatedBlogs?: {
    title: string;
    description: string;
    posts: Array<{
      title: string;
      description: string;
      slug: string;
      imageUrl: string;
      date: string;
    }>;
  };
}

export type TemplatePrompt = SingleInputPrompt | MultiInputPrompt2 | MultiInputPrompt3 | MultiInputPrompt4 | MultiInputPrompt5;

interface BaseTemplatePrompt {
  type: string;
  prefix: string;
  category: string;
  model?: string;
  isFree?: boolean;
}

interface SingleInputPrompt extends BaseTemplatePrompt {
  type: 'single';
}

interface MultiInputPrompt2 extends BaseTemplatePrompt {
  type: 'multi_2';
}

interface MultiInputPrompt3 extends BaseTemplatePrompt {
  type: 'multi_3';
}

interface MultiInputPrompt4 extends BaseTemplatePrompt {
  type: 'multi_4';
}

interface MultiInputPrompt5 extends BaseTemplatePrompt {
  type: 'multi_5';
}
