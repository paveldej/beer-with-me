<template>
  <div>
    <h2>Beer With Me</h2>

    <div v-if="posts.length === 0">
      <p>No posts found</p>
    </div>

    <div v-else>
      <div
        v-for="(barPosts, barName) in groupedByBar"
        :key="barName"
        class="bar-block"
      >
        <h3>{{ barName }}</h3>

        <PostComponent
          v-for="post in barPosts"
          :key="post._id"
          :beerWithMeId="post._id"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import PostComponent from '@/components/ViewPostComponent.vue'
import { getBeerWithMes } from '@/services/BeerWithMeServices.js'
import { getAllBars } from '@/services/barService'

const barId = ref('')
const bars = ref([])

const posts = ref([])

const groupedByBar = computed(() => {
  const groups = {}

  for (const post of posts.value) {
    const barName = post.bar?.name || 'Unknown Bar'
    if (!groups[barName]) groups[barName] = []
    groups[barName].push(post)
  }

  return groups
})
onMounted(async () => {
  try {
    bars.value = await getAllBars()

    for (const bar of bars.value) {
      console.log('Processing bar:', bar._id)
      barId.value = bar._id

      const res = await getBeerWithMes({ barId: barId.value })
      const fetchedPosts = res.data.data || []

      fetchedPosts.forEach(p => {
        p.bar = {
          _id: bar._id,
          name: bar.name
        }
      })
      posts.value.push(...fetchedPosts)
      console.log('Loaded beer posts with bar info:', posts.value)
    }
  } catch (err) {
    console.error(err)
  }
})
</script>
