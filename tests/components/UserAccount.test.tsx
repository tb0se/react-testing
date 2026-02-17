import { render, screen } from "@testing-library/react"
import UserAccount from "../../src/components/UserAccount"


describe('UserAccount', () => {

    it('should render the user\'s name', () => {
        render(<UserAccount user={{id: 0,name:'Jeff'}} />)

        const name = screen.getByText('Jeff')
        expect(name).toBeInTheDocument()
        
    })

    it('should render the edit button for admin users', () => {
        render(<UserAccount user={{id: 0, name:'Jeff', isAdmin: true}} />)

        const button = screen.getByRole('button');

        expect(button).toBeInTheDocument()
        expect(button).toHaveTextContent(/edit/i)
    })

    it('should not render the edit button for non admin users', () =>{
        render(<UserAccount user={{id:0, name: 'Jeff', isAdmin: false}} />);

        const button = screen.queryByRole('button')
        expect(button).not.toBeInTheDocument();
    })
    
})