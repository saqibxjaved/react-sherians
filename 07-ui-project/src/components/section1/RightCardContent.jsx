import { MoveRight } from 'lucide-react'

const RightCardContent = (props) => {
  return (
    <div className='absolute h-full w-full top-0 left-0 p-7 flex flex-col justify-between bg-black/20'>

                <h3 className='bg-white rounded-full text-xl font-bold w-10 h-10 text-black flex justify-center items-center'>
                    {props.id + 1}
                </h3>

                <div>
                    <div>
                        <p className='text-shadow-2xs text-white text-m leading-loose mb-9'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium id consequuntur dolores sed, pariatur magni!
                        </p>
                    </div>
                    <div className='flex gap-3 mt-4'>
                        <button className='bg-blue-600 text-white px-4 py-2 rounded-full font-semibold text-xl'>
                            {props.tag}
                        </button>
                        <button className='bg-blue-600 text-white w-10 h-10 rounded-full flex justify-center items-center font-semibold'>
                            <MoveRight size={20} />
                        </button>
                    </div>
                </div>

            </div>
  )
}

export default RightCardContent
