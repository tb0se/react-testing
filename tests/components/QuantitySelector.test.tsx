import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import QuantitySelector from '../../src/components/QuantitySelector'
import { Product } from '../../src/entities'
import { CartProvider } from '../../src/providers/CartProvider'

describe('QuantitySelector', () => {

    const renderComponent = () =>{
        const product: Product = {
            id: 1,
            name: 'Milk',
            price: 5,
            categoryId: 1
        }

        render(<CartProvider>
            <QuantitySelector product={product} />
        </CartProvider>);

        const getAddToCartButton = () => screen.getByRole('button', {name:/add to cart/i});
        const user = userEvent.setup();

        const getContols = () =>({
                quantity: screen.queryByRole('status'), 
                decrementButton: screen.queryByRole('button', {name: '-'}),
                incrementButton: screen.queryByRole('button', {name: '+'})
        });

        const addToCart = async () =>{
            const button = getAddToCartButton();
            await user.click(button);
        };

        const incrementQuantity = async () =>{
            const { incrementButton} = getContols();
            await user.click(incrementButton!);
        }

        const decrementQuantity = async () =>{
            const { decrementButton} = getContols();
            await user.click(decrementButton!);
        }



        return {
            getAddToCartButton,
            getContols,
            addToCart,
            incrementQuantity,
            decrementQuantity
        }
    }
    
    it('should render the add to cart button', () => {
        const {getAddToCartButton} = renderComponent();

        expect(getAddToCartButton()).toBeInTheDocument();
    })

    it('should add the product to the cart', async () => {
        const {getAddToCartButton, getContols, addToCart} = renderComponent();

        await addToCart();

        const {quantity, incrementButton, decrementButton} = getContols();
        
        expect(quantity).toHaveTextContent('1');

        expect(incrementButton).toBeInTheDocument();
        expect(decrementButton).toBeInTheDocument();

        expect(getAddToCartButton()).not.toBeInTheDocument();
    });

    it('should increment the quantity', async () => {
        const { addToCart, getContols, incrementQuantity} = renderComponent();

        await addToCart();

        await incrementQuantity();
        
        const { quantity} = getContols();
        expect(quantity).toHaveTextContent('2')
    })

    it('should decrement the quantity', async () => {
        const { addToCart, getContols, incrementQuantity, decrementQuantity} = renderComponent();

        await addToCart();

        await incrementQuantity()
        await decrementQuantity();
        
        const { quantity} = getContols();
        expect(quantity).toHaveTextContent('1')
    })

    it('should remove the product from the cart  ', async () => {
        const {getAddToCartButton, addToCart, getContols, decrementQuantity} = renderComponent();
        await addToCart();
        
        
        await decrementQuantity();
        
        const { decrementButton, quantity, incrementButton} = getContols();
        expect(quantity).not.toBeInTheDocument();
        expect(decrementButton).not.toBeInTheDocument();
        expect(incrementButton).not.toBeInTheDocument();
        expect(getAddToCartButton()).toBeInTheDocument(); // TODO: change this to a function
    })
})