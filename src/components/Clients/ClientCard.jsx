import React from "react";

const ClientCard = ({client}) => {

return (

<div

className="
flex
h-32
w-64
shrink-0
items-center
gap-5
rounded-2xl
border
border-green-100
bg-white
px-6
shadow-md
transition-all
duration-500
hover:-translate-y-2
hover:shadow-xl
"

>


<div
className="
h-16
w-16
rounded-xl
bg-green-50
p-3
shrink-0
"
>

<img
src={client.logo}
alt={client.name}
className="h-full w-full object-contain"
/>

</div>


<div>

<h3 className="
text-base
font-bold
text-gray-800
">
{client.name}
</h3>


<p className="
text-xs
text-gray-500
mt-1
">
Trusted Partner
</p>


</div>


</div>

)

}

export default ClientCard;