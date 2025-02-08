import { HStack } from "@chakra-ui/react"
import {
    PaginationNextTrigger,
    PaginationPageText,
    PaginationPrevTrigger,
    PaginationRoot,
} from "@/components/ui/pagination"
import { PaginationProps } from "@/utils/types"
import { useRouter } from "next/navigation"

export default function Pagination({ count, pageSize, defaultPage }: PaginationProps) {
    const router = useRouter();

    const handlePageChange = (newPage: number) => {
        // Get the current URL search parameters
        const searchParams = new URLSearchParams(window.location.search)

        // Update the 'page' query param with the new page
        searchParams.set('page', newPage.toString())

        // Update the URL with the new 'page' parameter while preserving other query params
        router.push(`${window.location.pathname}?${searchParams.toString()}`)
    }

    return (
        <PaginationRoot count={count} pageSize={pageSize} defaultPage={defaultPage} maxW="240px" onPageChange={(e) => handlePageChange(e.page)} >
            <HStack gap="4">
                <PaginationPrevTrigger />
                <PaginationPageText />
                <PaginationNextTrigger />
            </HStack>
        </PaginationRoot>
    )
}
