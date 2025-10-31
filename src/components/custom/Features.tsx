import React from 'react'
import {features} from '../../data/features';
import { FeatureCard } from './FeatureCard';

function Features() {
    return (
        <div>
            <div className='flex flex-col justify-center items-center space-y-5 mt-10 mb-10'>
                <h2 className='text-5xl'>Everything you need to succeed</h2>
                <p className='text-grey-900'>Powerful features to streamline your workflow</p>
            </div>
            <div className='mt-10 px-6 mt-14'>
                <div className="grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-4  gap-8">
                {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <FeatureCard
                  key={feature.id}
                  title={feature.title}
                  description={feature.description}
                  icon={<Icon/>}
                  color={feature.color}
            />
          );
        })}
                </div>
            </div>
        </div>
    );
}

export default Features;