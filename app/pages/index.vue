<script setup lang="ts">
import { brand } from '~/utils/brand'

// rename '_work' folder to work' 'for the projects to sohw, otherwise delete
const { data: work } = await useAsyncData('home-work',
  () => queryCollection('work').where('featured', '=', true).order('date', 'DESC').limit(3).all()
)

const { data: posts } = await useAsyncData('home-blog',
  () => queryCollection('blog').where('published', '=', true).order('date', 'DESC').limit(3).all()
)

useSeoMeta({ title: brand.name, description: brand.description })

const services = [
  { title: 'Service One', description: 'A short description of what this service covers and who it is for.' },
  { title: 'Service Two', description: 'A short description of what this service covers and who it is for.' },
  { title: 'Service Three', description: 'A short description of what this service covers and who it is for.' }
]

const testimonials = [
  {
    quote: 'Placeholder testimonial. Replace with a real quote from a client that speaks to results, collaboration, or craft.',
    name: 'Client Name',
    role: 'Job Title',
    company: 'Company Name'
  },
  {
    quote: 'Another placeholder testimonial. Keep quotes specific and concise — one strong sentence beats a paragraph.',
    name: 'Client Name',
    role: 'Job Title',
    company: 'Company Name'
  }
]
</script>

<template>
  <div>
    <SectionHero :title="brand.tagline" :subtitle="brand.description" />

    <section v-if="work?.length" class="py-20 border-t border-(--color-border)">
      <div class="max-w-5xl mx-auto px-6">
        <div class="flex items-end justify-between mb-10">
          <h2 class="font-serif text-3xl md:text-4xl font-semibold">Selected work</h2>
          <BaseButton to="/work" variant="ghost" size="sm">All projects →</BaseButton>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <CardWork
            v-for="item in work"
            :key="item.path"
            :title="item.title"
            :description="item.description"
            :image="item.image"
            :tags="item.tags"
            :to="item.path"
            :year="String(new Date(item.date).getFullYear())"
            :role="item.role"
          />
        </div>
      </div>
    </section>

    <SectionServices title="What I do" :items="services" />

    <SectionTestimonials title="What people say" :items="testimonials" />

    <section v-if="posts?.length" class="py-20 border-t border-(--color-border)">
      <div class="max-w-5xl mx-auto px-6">
        <div class="flex items-end justify-between mb-10">
          <h2 class="font-serif text-3xl md:text-4xl font-semibold">From the blog</h2>
          <BaseButton to="/blog" variant="ghost" size="sm">All posts →</BaseButton>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <CardBlog
            v-for="post in posts"
            :key="post.path"
            :title="post.title"
            :description="post.description"
            :date="post.date"
            :tags="post.tags"
            :image="post.image"
            :to="post.path"
            :min-read="post.minRead"
          />
        </div>
      </div>
    </section>

    <SectionContact />
  </div>
</template>
