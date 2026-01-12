import { useState, useCallback, useMemo } from 'react';
import { CATEGORIES, PRESETS } from '../data/mockData';

export const useConfigurator = () => {
    const [selections, setSelections] = useState<Record<string, string>>(() => {
        // Default selections
        const defaults: Record<string, string> = {};
        CATEGORIES.forEach(cat => {
            defaults[cat.id] = cat.options[0].id;
        });
        return defaults;
    });

    const updateSelection = useCallback((categoryId: string, optionId: string) => {
        setSelections(prev => ({
            ...prev,
            [categoryId]: optionId
        }));
    }, []);

    const applyPreset = useCallback((presetId: string) => {
        const preset = PRESETS.find(p => p.id === presetId);
        if (preset) {
            setSelections(prev => ({
                ...prev,
                ...preset.selections
            }));
        }
    }, []);

    const randomize = useCallback(() => {
        const randomSelections: Record<string, string> = {};
        CATEGORIES.forEach(cat => {
            const randomIndex = Math.floor(Math.random() * cat.options.length);
            randomSelections[cat.id] = cat.options[randomIndex].id;
        });
        setSelections(randomSelections);
    }, []);

    const reset = useCallback(() => {
        const defaults: Record<string, string> = {};
        CATEGORIES.forEach(cat => {
            defaults[cat.id] = cat.options[0].id;
        });
        setSelections(defaults);
    }, []);

    const totalPrice = useMemo(() => {
        let total = 0;
        Object.entries(selections).forEach(([catId, optId]) => {
            const category = CATEGORIES.find(c => c.id === catId);
            const option = category?.options.find(o => o.id === optId);
            if (option) {
                total += option.priceDelta;
            }
        });
        return total;
    }, [selections]);

    const validationErrors = useMemo(() => {
        const errors: string[] = [];
        const fireRating = selections['fire-rating'];
        const hinges = selections['hinges'];
        const doorType = selections['base-door'];

        if (fireRating === 'fire-60' || fireRating === 'fire-90') {
            if (hinges !== 'hinge-ball') {
                errors.push('High fire rating requires Ball Bearing hinges.');
            }
            if (doorType === 'door-glass') {
                errors.push('Glass inserts are not recommended for 60+ min fire ratings.');
            }
        }

        return errors;
    }, [selections]);

    return {
        selections,
        updateSelection,
        applyPreset,
        randomize,
        reset,
        totalPrice,
        validationErrors,
    };
};
