import { Box, Flex, createListCollection } from "@chakra-ui/react";
import {
    SelectContent,
    SelectLabel,
    SelectItem,
    SelectRoot,
    SelectTrigger,
    SelectValueText,
} from "@/components/ui/select";
import { useRouter } from "next/navigation";
import { filterData } from "@/utils/filterData";

export default function SearchFilters() {
    const router = useRouter();

    const handleFilterChange = (queryName: string, value: string) => {
        const searchParams = new URLSearchParams(window.location.search);
        if (value) {
            searchParams.set(queryName, value);
        } else {
            searchParams.delete(queryName);
        }
        router.push(`${window.location.pathname}?${searchParams.toString()}`);
    };

    return (
        <Box p={4} bg="white" borderRadius="md" shadow="md">
            <Flex wrap="wrap" gap={5} justify="center">
                {filterData.map((filter) => (
                    <SelectRoot
                        key={filter.queryName}
                        variant="subtle"
                        collection={createListCollection({ items: filter.items })}
                        onValueChange={(e) => handleFilterChange(filter.queryName, e.value[0])}
                        width={250}
                    >
                        <SelectLabel textAlign='center' fontSize={15} fontWeight="semibold">{filter.placeholder}</SelectLabel>
                        <SelectTrigger rounded="lg" background='gray.100'>
                            <SelectValueText placeholder={filter.placeholder} padding={2} />
                        </SelectTrigger>
                        <SelectContent>
                            {filter.items.map((item) => (
                                <SelectItem item={item} key={item.value}>
                                    {item.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </SelectRoot>
                ))}
            </Flex>
        </Box>
    );
}
