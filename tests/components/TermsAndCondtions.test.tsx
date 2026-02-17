import { render, screen } from "@testing-library/react"
import TermsAndConditions from "../../src/components/TermsAndConditions"
import userEvent from "@testing-library/user-event"


describe('TermsAndCondtions', () => {

    const renderComponent = () =>{
         render(<TermsAndConditions />)

         return{
            heading: screen.getByRole('heading'),
            checkbox: screen.getByRole('checkbox'),
            button: screen.getByRole('button')

         }
    }
    
    it('should render with correct text and initial state', () => {

        // render(<TermsAndConditions />) OLD
        const { heading, checkbox, button } = renderComponent();

        // const heading = screen.getByRole('heading');
        // expect(heading).toBeInTheDocument(); Do not need this if using 'getByRole'
        expect(heading).toHaveTextContent('Terms & Conditions');

        // const checkbox = screen.getByRole('checkbox');
        // expect(checkbox).toBeInTheDocument();
        expect(checkbox).not.toBeChecked();

        // const button = screen.getByRole('button', {name: /submit/i})
        // expect(button).toBeInTheDocument();
        expect(button).toBeDisabled();
        
    })

    it('should should enable the button when checkbox is checked',async () => {
        // Arrange
        // render(<TermsAndConditions />)
        const { checkbox, button} = renderComponent()

        // Act
        // const checkbox =  screen.getByRole('checkbox');
        const user = userEvent.setup();
        await user.click(checkbox);

        // Assert
        // expect(screen.getByRole('button')).toBeEnabled();
        expect(button).toBeEnabled();



    })
})