import { render, screen, waitForElementToBeRemoved } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Category, Product } from '../../src/entities'
import BrowseProducts from '../../src/pages/BrowseProductsPage'
import AllProviders from '../AllProviders'
import { db, getProductsByCategory } from '../mocks/db'
import { simulateDelay, simulateError } from '../utils'

describe('BrowseProductsPage', () => {
    const categories: Category[] = [];
    const products: Product[] = [];

    beforeAll(() =>{
        [1,2].forEach((item) =>{
            const category = db.category.create({ name: 'Category '+ item})
            categories.push(category);
            [1,2].forEach(() =>{
                products.push(db.product.create({ categoryId: category.id}));
            })
            
        })
    })

    afterAll(() => {
        const categoryIds = categories.map(category => category.id);
        db.category.deleteMany({
            where: { id: { in: categoryIds}}
        });

        const productIds = products.map(product => product.id);
        db.product.deleteMany({
            where: { id: { in: productIds}}
        });
    })

    /**
     * ==============================
     * Testing Loading skeletons
     * ==============================
     */
    
    it('should show loading skeleton when fetching data categories', () => {
        simulateDelay('/categories');

        const {getCategoriesSkeleton} = renderComponent();

        expect(getCategoriesSkeleton()).toBeInTheDocument()

    })

    it('should show hide skeleton after categories are fetched', async () => {

        const {getCategoriesSkeleton} = renderComponent();

        await waitForElementToBeRemoved(getCategoriesSkeleton)
    })

    it('should show loading skeleton when fetching products from API', () => {
        simulateDelay('/products');

        const { getProductsSkeleton} = renderComponent();

        expect(getProductsSkeleton()).toBeInTheDocument()

    })

    it('should show hide skeleton after products are fetched', async () => {

        const {getProductsSkeleton} = renderComponent();

        await waitForElementToBeRemoved(getProductsSkeleton)
    })

    /**
     * ==============================
     * Testing Error handling
     * ==============================
     */

    it('should should not render an error if categories cannot be fetched', async () => {
        simulateError('/categories');

        const {getCategoriesSkeleton, getCategoriesComboBox} = renderComponent();

        // Wait for skeleton loader to be removed
        await waitForElementToBeRemoved(getCategoriesSkeleton);

        expect(screen.queryByText(/error/i)).not.toBeInTheDocument();

        expect(getCategoriesComboBox()).not.toBeInTheDocument();
        
    })

    it('should render an error if products cannot be fetched', async () => {
        simulateError('/products');

        renderComponent();

        expect(await screen.findByText(/error/i)).toBeInTheDocument()
    })

    /**
     * ==============================
     * Testing Data rendering
     * ==============================
     */

    it('should render categories', async () => {
        const {getCategoriesSkeleton, getCategoriesComboBox} = renderComponent();

       await waitForElementToBeRemoved(getCategoriesSkeleton);

        const combobox = getCategoriesComboBox();
        expect(combobox).toBeInTheDocument();

        const user =  userEvent.setup();
        await user.click(combobox!);

        expect(screen.getByRole('option', { name: /all/i})).toBeInTheDocument();
        categories.forEach(category =>{
            expect(screen.getByRole('option', { name: category.name})).toBeInTheDocument()
        })

    })

    it('should render products', async () => {
        const { getProductsSkeleton} = renderComponent();

        await waitForElementToBeRemoved(getProductsSkeleton)

        products.forEach(product => {
            screen.getByText(product.name)
        })
    })


    /**
     * ==============================
     * Testing Filtering
     * ==============================
     */

    it('should filter products by category', async () => {
        const { selectCategory, expectProductsToBeInTheDocument} = renderComponent();

        const selectedCategory = categories[0];
        await selectCategory(selectedCategory.name);

        const products = getProductsByCategory(selectedCategory.id);
        expectProductsToBeInTheDocument(products);
    })

    it('should render all products if all category is selected', async () => {
         const { selectCategory, expectProductsToBeInTheDocument} = renderComponent();

        await selectCategory(/all/i);

        const products = db.product.getAll();
        expectProductsToBeInTheDocument(products);


    })
    
});

const renderComponent =() =>{
    render(<BrowseProducts />, { wrapper: AllProviders});

    const getCategoriesSkeleton = () => screen.getByRole('progressbar', {name: /categories/i});

    const getProductsSkeleton = () => screen.queryByRole('progressbar', {name: /products/i});

    const getCategoriesComboBox = () => screen.queryByRole('combobox');

    const selectCategory = async (name: RegExp | string) => {
        await waitForElementToBeRemoved(getCategoriesSkeleton);
        const combobox = getCategoriesComboBox();
        const user = userEvent.setup();

        await user.click(combobox!);
        const option = screen.getByRole('option', { name});
        await user.click(option);
    }

    const expectProductsToBeInTheDocument = (products: Product[]) =>{
        const rows = screen.getAllByRole('row');
        const dataRows = rows.slice(1); // remove the headings
        expect(dataRows).toHaveLength(products.length);

        products.forEach((product) =>{
            expect(screen.getByText(product.name)).toBeInTheDocument()
        })
    }

    return {
        getProductsSkeleton,
        getCategoriesSkeleton,
        getCategoriesComboBox,
        selectCategory,
        expectProductsToBeInTheDocument
    }
}