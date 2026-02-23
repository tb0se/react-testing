

import { Select } from '@radix-ui/themes';
import { Category } from '../entities';
import Skeleton from 'react-loading-skeleton';

type CategorySelectprops = Readonly<{
    isLoading: boolean;
    data?: Category[];
    error: Error | null;
    onValueChange: (categoryId: string) => void;
}>;


function CategorySelect({data, isLoading, error, onValueChange}: CategorySelectprops) {
    if (isLoading) return <progress aria-label="loading categories"><Skeleton /></progress>;
    if (error) return null;
    return (
        <Select.Root
        onValueChange={onValueChange}
        >
        <Select.Trigger placeholder="Filter by Category" />
        <Select.Content>
            <Select.Group>
            <Select.Label>Category</Select.Label>
            <Select.Item value="all">All</Select.Item>
            {data?.map((category) => (
                <Select.Item key={category.id} value={category.id.toString()}>
                {category.name}
                </Select.Item>
            ))}
            </Select.Group>
        </Select.Content>
        </Select.Root>
    );
}

export default CategorySelect;