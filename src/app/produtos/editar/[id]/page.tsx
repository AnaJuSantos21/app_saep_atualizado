'use client'
import NavBar from '@/app/components/Navbar';
import FormularioProduto from '@/app/components/FormularioProduto';
import { withAuth } from '@/app/components/withAuth';

function Edicao({ params }: { params: { id: string}}) {
    // O formulário vai sber que está em modo 'edição'
    return (
        <section className='h-screen'>
        <NavBar texto={ "Edição de Produto"} />
        <FormularioProduto id={params.id} />
        </section>
    );
    }

    export default withAuth(Edicao);
