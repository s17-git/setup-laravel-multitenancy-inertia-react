import { Head } from '@inertiajs/react';

export default function Welcome() {
    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="container py-5">
                <h1 className="text-primary">Hello Bootstrap + React + Inertia + TS!</h1>
                <button className="btn btn-success">Click Me</button>
                </div>        
                
        </>
    );
}
