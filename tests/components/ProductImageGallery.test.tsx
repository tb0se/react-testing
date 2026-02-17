import { render, screen } from "@testing-library/react"
import ProductImageGallery from "../../src/components/ProductImageGallery"


describe('ProductImageGallery', () => { 
    
    it('should render no images if image urls is empty', () => {

        const {container} = render(<ProductImageGallery imageUrls={[]} />)

        expect(container).toBeEmptyDOMElement();
        
    })

    it('should render a list of images', () => {
        const imageUrls = ['/image1', '/image1']

        render(<ProductImageGallery imageUrls={imageUrls} />)

        const images = screen.getAllByRole('img');

        expect(images).toHaveLength(2);
        imageUrls.forEach((url, index)=>{
            expect(images[index]).toHaveAttribute('src', url)
        })
    })

 })