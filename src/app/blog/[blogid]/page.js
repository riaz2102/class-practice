import React from 'react';

const page = async ({params}) => {
    const {blogid}= await params
    return (
        <div>
            <h1>
                this is blog product page :
                {blogid}
            </h1>
        </div>
    );
};

export default page;