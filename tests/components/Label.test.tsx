import { render, screen } from '@testing-library/react';
import Label from '../../src/components/Label';
import { LanguageProvider } from '../../src/providers/language/LanguageProvider';
import { Language } from '../../src/providers/language/type';

describe('Label', () => {

    const renderComponent = (labelId: string, lan: Language) =>{
        render(<LanguageProvider language={lan}>
            <Label  labelId={labelId} />
        </LanguageProvider>);
    }

    describe('Give the current language is EN', () => { 
        it.each([
            {labelId: 'welcome', text: 'Welcome'},
            {labelId: 'new_product', text: 'New Product'},
            {labelId: 'edit_product', text: 'Edit Product'},
        ])('should render $text for $labelId', ({labelId, text}) => {
            renderComponent(labelId, 'en');
            expect(screen.getByText(text)).toBeInTheDocument();

        })
     });

     describe('Give the current language is ES', () => { 
        it.each([
            {labelId: 'welcome', text: 'Bienvenidos'},
            {labelId: 'new_product', text: 'Nuevo Producto'},
            {labelId: 'edit_product', text: 'Editar Producto'},
        ])('should render $text for $labelId', ({labelId, text}) => {
            renderComponent(labelId, 'es');
            expect(screen.getByText(text)).toBeInTheDocument();

        })
     })

     it('should throw an error if given an invalid labelid', () => {

        expect(() => renderComponent('!', 'en')).toThrowError();
        
     })

    
})