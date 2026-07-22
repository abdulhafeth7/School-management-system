<script setup lang="ts">
import BaseButton from '@/shared/design-system/Button'

import PlaygroundLayout from '../components/PlaygroundLayout'
import PlaygroundSidebar from '../components/PlaygroundSidebar'
import PlaygroundSection from '../components/PlaygroundSection'
import PlaygroundCard from '../components/PlaygroundCard'
</script>

<template>
  <PlaygroundLayout>
    <template #sidebar>
      <PlaygroundSidebar />
    </template>

    <PlaygroundSection
      id="buttons"
      title="Buttons"
      description="Reusable button component with different variants, sizes and states."
    >
      <PlaygroundCard title="Primary">
        <BaseButton> Primary </BaseButton>
      </PlaygroundCard>

      <PlaygroundCard title="Secondary">
        <BaseButton variant="secondary"> Secondary </BaseButton>
      </PlaygroundCard>

      <PlaygroundCard title="Success">
        <BaseButton variant="success"> Success </BaseButton>
      </PlaygroundCard>

      <PlaygroundCard title="Danger">
        <BaseButton variant="danger"> Danger </BaseButton>
      </PlaygroundCard>

      <PlaygroundCard title="Warning">
        <BaseButton variant="warning"> Warning </BaseButton>
      </PlaygroundCard>

      <PlaygroundCard title="Outline">
        <BaseButton variant="outline"> Outline </BaseButton>
      </PlaygroundCard>

      <PlaygroundCard title="Ghost">
        <BaseButton variant="ghost"> Ghost </BaseButton>
      </PlaygroundCard>

      <PlaygroundCard title="Loading">
        <BaseButton loading> Saving... </BaseButton>
      </PlaygroundCard>

      <PlaygroundCard title="Disabled">
        <BaseButton disabled> Disabled </BaseButton>
      </PlaygroundCard>

      <PlaygroundCard title="Rounded">
        <BaseButton rounded> Rounded </BaseButton>
      </PlaygroundCard>

      <PlaygroundCard title="Block">
        <div style="width: 100%">
          <BaseButton block> Full Width </BaseButton>
        </div>
      </PlaygroundCard>
    </PlaygroundSection>
  </PlaygroundLayout>
</template>
