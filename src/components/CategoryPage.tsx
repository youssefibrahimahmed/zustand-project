import { FormControl, Grid, InputLabel, MenuItem, Select, useColorScheme } from '@mui/material';
import  { useState } from 'react'
import { products } from '../Data/Products';
import { CollectionData } from '../Data/CollectionData';
import ProductCard from './ProductCard';
interface CategoryPageProps {
    collection: string;
}
const CategoryPage = ({ collection }: CategoryPageProps) => {
    const { mode} = useColorScheme();
    const productsList = products.filter(
        (item) => item.collection === collection
    )
    const category = CollectionData.find((item) => item.collection === collection)

    const sorting = [
        { value: 'name', label: 'Name' },
        { value: 'price-desc', label: 'Price (High to Low)' },
        { value: 'price-asc', label: 'Price (Low to High)' },
    ]
    const [sort, setSort] = useState(sorting[0].value);
    const sortedData = [...productsList].sort((a, b) => {
        switch (sort) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'price-desc':
                return b.price - a.price;

            case 'price-asc':
                return a.price - b.price;
            default:
                return 0;
        }
    })
    if (!mode) return null;
    if (!category) return <h1>Category not found</h1>;

    const isDark = mode === "dark"





    return (
        <>
            <div className={`header  py-20
      ${isDark ? 'bg-[#100E0C]  ' : 'bg-[#eee]'}
      `} >
                <h2 className='font-serif text-4xl ml-2 md:ml-30 font-semibold mt-10  '>{category.name}</h2>
                <p className='text-gray-400 text-lg ml-2 md:ml-30 mt-3  w-[95%] md:w-[45%] font-semibold'>{category.desc}</p>
            </div>
            <div className='my-10 w-[100%] mx-auto '>
                <div className='flex justify-between items-center px-3 md:px-20'>
                    <h2 className='pl-10 mb-7 text-md  font-semibold text-gray-400'>{productsList.length} products</h2>




                    <div className='!height-0'>
                        <FormControl sx={{ minHeight: 10, m: 1, minWidth: 10 }} size="small">
                            <InputLabel >Sort By</InputLabel>
                            <Select
                                value={sort}
                                label="Sort By"
                                className='text-center w-30  sm:min-w-44 '
                                sx={{ height: 37, fontSize: 12 }}
                                onChange={(e) => setSort(e.target.value)}
                            >
                                {sorting.map((sortOption) => (
                                    <MenuItem className='flex flex-col'
                                        key={sortOption.value}
                                        value={sortOption.value}
                                    >
                                        <p className='block text-xs font-bold '>{sortOption.label}</p>
                                    </MenuItem>
                                ))}

                            </Select>

                        </FormControl>
                    </div>

                </div>
                <Grid className='ml-3 md:ml-30' container spacing={2}>
                    {sortedData.map((item, index) => (
                        <Grid
                            key={item.id}
                            size={{ xs: 12, sm: 6, md: 3 }}
                        >
                            <ProductCard
                                product={item}
                                mode={mode}
                            />
                        </Grid>
                    ))}
                </Grid>
            </div>

        </>
    )
}

export default CategoryPage