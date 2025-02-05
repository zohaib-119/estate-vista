import { Group } from "@chakra-ui/react"
import {
    PaginationItems,
    PaginationNextTrigger,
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
        <PaginationRoot count={count} pageSize={pageSize} defaultPage={defaultPage} variant="solid" onPageChange={(e) => handlePageChange(e.page)} >
            <Group attached>
                <PaginationPrevTrigger />
                <PaginationItems />
                <PaginationNextTrigger />
            </Group>
        </PaginationRoot>
    )
}
