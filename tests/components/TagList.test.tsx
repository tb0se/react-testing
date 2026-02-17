import { render, screen, waitFor} from '@testing-library/react'
import TagList from '../../src/components/TagList'

describe('TagList', () => { 
    
    test('should render tags', async () => {
        // Component has a Promise 
        render(<TagList />)

        // Option 1: Calls the callback until it times out
        await waitFor(() =>{
            const listItems = screen.getAllByRole('listitem')

            expect(listItems.length).toBeGreaterThan(0)
        })

        // Option 2: Combination of waitFor and getAll
        const listItems = await screen.findAllByRole('listitem')
        expect(listItems.length).toBeGreaterThan(0)

        
     })
 })