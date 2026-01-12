export interface Option {
    id: string;
    label: string;
    description?: string;
    categoryId: string;
    assetKey?: string;
    priceDelta: number;
    compatibleWith?: string[];
    incompatibleWith?: string[];
    tags?: string[];
}

export interface Category {
    id: string;
    label: string;
    description?: string;
    options: Option[];
}

export interface Preset {
    id: string;
    label: string;
    description: string;
    selections: Record<string, string>;
}

export const CATEGORIES: Category[] = [
    {
        id: 'base-door',
        label: 'Base Door',
        description: 'Select the primary door structure and dimensions.',
        options: [
            { id: 'door-flush', label: 'Flush Door', categoryId: 'base-door', assetKey: 'slab_flush', priceDelta: 200, tags: ['popular'] },
            { id: 'door-paneled', label: 'Paneled Door', categoryId: 'base-door', assetKey: 'slab_paneled', priceDelta: 350 },
            { id: 'door-glass', label: 'Glass Insert Door', categoryId: 'base-door', assetKey: 'slab_glass', priceDelta: 500, tags: ['premium'] },
            { id: 'door-double', label: 'Double Door', categoryId: 'base-door', assetKey: 'slab_double', priceDelta: 800 },
        ],
    },
    {
        id: 'size',
        label: 'Door Size',
        options: [
            { id: 'size-30-80', label: '30" x 80"', categoryId: 'size', priceDelta: 0 },
            { id: 'size-32-80', label: '32" x 80"', categoryId: 'size', priceDelta: 25 },
            { id: 'size-36-80', label: '36" x 80"', categoryId: 'size', priceDelta: 50 },
        ],
    },
    {
        id: 'handing',
        label: 'Handing',
        options: [
            { id: 'handing-left', label: 'Left Hand', categoryId: 'handing', priceDelta: 0 },
            { id: 'handing-right', label: 'Right Hand', categoryId: 'handing', priceDelta: 0 },
        ],
    },
    {
        id: 'material',
        label: 'Material & Finish',
        options: [
            { id: 'mat-wood-walnut', label: 'Walnut Wood', categoryId: 'material', assetKey: 'finish_walnut', priceDelta: 150 },
            { id: 'mat-wood-oak', label: 'Oak Wood', categoryId: 'material', assetKey: 'finish_oak', priceDelta: 120 },
            { id: 'mat-metal-white', label: 'White Metal', categoryId: 'material', assetKey: 'finish_white', priceDelta: 50 },
            { id: 'mat-metal-black', label: 'Matte Black Metal', categoryId: 'material', assetKey: 'finish_black', priceDelta: 80 },
            { id: 'mat-composite-gray', label: 'Gray Composite', categoryId: 'material', assetKey: 'finish_gray', priceDelta: 30 },
        ],
    },
    {
        id: 'knob',
        label: 'Knob / Lever',
        options: [
            { id: 'knob-none', label: 'None', categoryId: 'knob', priceDelta: 0 },
            { id: 'knob-round-chrome', label: 'Round Chrome', categoryId: 'knob', assetKey: 'knob_round_chrome', priceDelta: 45 },
            { id: 'knob-lever-black', label: 'Modern Black Lever', categoryId: 'knob', assetKey: 'lever_black', priceDelta: 65 },
            { id: 'knob-smart', label: 'Smart Lockset', categoryId: 'knob', assetKey: 'knob_smart', priceDelta: 250, tags: ['tech'] },
        ],
    },
    {
        id: 'handle',
        label: 'Handle / Pull',
        options: [
            { id: 'handle-none', label: 'None', categoryId: 'handle', priceDelta: 0 },
            { id: 'handle-bar-silver', label: 'Silver Bar Pull', categoryId: 'handle', assetKey: 'handle_bar_silver', priceDelta: 85 },
            { id: 'handle-offset-black', label: 'Black Offset Pull', categoryId: 'handle', assetKey: 'handle_offset_black', priceDelta: 95 },
        ],
    },
    {
        id: 'hinges',
        label: 'Hinges',
        options: [
            { id: 'hinge-standard', label: 'Standard', categoryId: 'hinges', assetKey: 'hinge_standard', priceDelta: 20 },
            { id: 'hinge-ball', label: 'Ball Bearing', categoryId: 'hinges', assetKey: 'hinge_ball', priceDelta: 40 },
            { id: 'hinge-concealed', label: 'Concealed', categoryId: 'hinges', assetKey: 'hinge_concealed', priceDelta: 120 },
        ],
    },
    {
        id: 'fire-rating',
        label: 'Fire Rating',
        options: [
            { id: 'fire-none', label: 'None', categoryId: 'fire-rating', priceDelta: 0 },
            { id: 'fire-20', label: '20 Minute', categoryId: 'fire-rating', assetKey: 'label_fire_20', priceDelta: 100 },
            { id: 'fire-60', label: '60 Minute', categoryId: 'fire-rating', assetKey: 'label_fire_60', priceDelta: 250 },
            { id: 'fire-90', label: '90 Minute', categoryId: 'fire-rating', assetKey: 'label_fire_90', priceDelta: 400 },
        ],
    },
    {
        id: 'accessories',
        label: 'Accessories',
        options: [
            { id: 'acc-kickplate-brass', label: 'Brass Kickplate', categoryId: 'accessories', assetKey: 'kickplate_brass', priceDelta: 55 },
            { id: 'acc-kickplate-steel', label: 'Stainless Kickplate', categoryId: 'accessories', assetKey: 'kickplate_steel', priceDelta: 65 },
            { id: 'acc-peephole', label: 'Peephole', categoryId: 'accessories', assetKey: 'peephole', priceDelta: 15 },
            { id: 'acc-closer', label: 'Surface Closer', categoryId: 'accessories', assetKey: 'closer', priceDelta: 180 },
        ],
    },
];

export const PRESETS: Preset[] = [
    {
        id: 'preset-budget',
        label: 'Budget Apartment',
        description: 'Simple, functional, and cost-effective.',
        selections: {
            'base-door': 'door-flush',
            'size': 'size-30-80',
            'handing': 'handing-right',
            'material': 'mat-metal-white',
            'knob': 'knob-round-chrome',
            'hinges': 'hinge-standard',
        },
    },
    {
        id: 'preset-modern',
        label: 'Premium Modern',
        description: 'Sleek black finishes with a glass insert.',
        selections: {
            'base-door': 'door-glass',
            'size': 'size-36-80',
            'handing': 'handing-left',
            'material': 'mat-metal-black',
            'knob': 'knob-lever-black',
            'handle': 'handle-bar-silver',
            'hinges': 'hinge-concealed',
        },
    },
    {
        id: 'preset-office',
        label: 'Fire Safe Office 60',
        description: 'High safety standards for commercial use.',
        selections: {
            'base-door': 'door-flush',
            'size': 'size-36-80',
            'handing': 'handing-right',
            'material': 'mat-composite-gray',
            'knob': 'knob-lever-black',
            'hinges': 'hinge-ball',
            'fire-rating': 'fire-60',
            'accessories': 'acc-closer',
        },
    },
];
