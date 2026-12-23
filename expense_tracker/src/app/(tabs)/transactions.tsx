import { View, Text, TouchableOpacity, FlatList, Pressable, SectionList } from 'react-native'
import React, { useMemo, useState } from 'react'
import SafeWrapper from '@/components/ui/SafeWrapper'
import DynamicIcon from '@/components/ui/DynamicIcon'
import { Expense } from '../../constants/types' 

type Section = {
  title: string
  data: Expense[]
}

const transactions = () => {
  
  const [selected_filter, set_selected_filter] = useState<string>('All')

  const filterBtns: string[] = ['All', 'Income', 'Expenses']

  const transactions: Expense[] = [
    {
      id: 0,
      amount: 23,
      description: 'Ocarina Of Time',
      expense_date: '2026-12-14',
      category: {
        id: 3,
        name: 'Hobbies'
      }
    },
    {
      id: 1,
      amount: 7.5,
      description: 'Sensations',
      expense_date: '2026-12-15',
      category: {
        id: 0,
        name: 'Food'
      }
    },
    {
      id: 2,
      amount: 6.23,
      description: 'Uber',
      expense_date: '2026-12-11',
      category: {
        id: 1,
        name: 'Transport'
      }
    },
    {
      id: 3,
      amount: 30,
      description: 'New shoes',
      expense_date: '2026-12-17',
      category: {
        id: 2,
        name: 'Shopping'
      }
    },
    {
      id: 4,
      amount: 80,
      description: 'HMRC',
      expense_date: '2026-12-19',
      category: {
        id: 4,
        name: 'Other'
      }
    },

    
    {
      id: 0,
      amount: 23,
      description: 'Ocarina Of Time',
      expense_date: '2026-11-14',
      category: {
        id: 3,
        name: 'Hobbies'
      }
    },
    {
      id: 1,
      amount: 7.5,
      description: 'Sensations',
      expense_date: '2026-11-15',
      category: {
        id: 0,
        name: 'Food'
      }
    },
    {
      id: 2,
      amount: 6.23,
      description: 'Uber',
      expense_date: '2026-11-11',
      category: {
        id: 1,
        name: 'Transport'
      }
    },
    {
      id: 3,
      amount: 30,
      description: 'New shoes',
      expense_date: '2026-11-17',
      category: {
        id: 2,
        name: 'Shopping'
      }
    },
    {
      id: 4,
      amount: 80,
      description: 'HMRC',
      expense_date: '2026-11-19',
      category: {
        id: 4,
        name: 'Other'
      }
    },
    
  ]

  const sections = useMemo(() => groupByMonth(transactions), [transactions])

  const groupByMonth = (transactions: Expense[]): Section[] => {
    // Sort newest first so both sections and items are ordered properly
    const sorted = [...transactions].sort((a, b) =>
      b.expense_date.localeCompare(a.expense_date)
    );

    const grouped: Record<string, Expense[]> = {};

    for (const item of sorted) {
      // Parse YYYY-MM-DD safely without timezone shifting
      const [year, month] = item.expense_date.split('-').map(Number);
      const date = new Date(year, month - 1, 1);

      const monthLabel = date.toLocaleString('en-GB', {
        month: 'long',
        year: 'numeric',
      }); // e.g. "December 2026"

      if (!grouped[monthLabel]) {
        grouped[monthLabel] = [];
      }
      grouped[monthLabel].push(item);
    }

    return Object.entries(grouped).map(([title, data]) => ({
      title,
      data,
    }));
  };
    
  return (
    <SafeWrapper>
      
      {/* title and search btn */}
      <View
        className='flex flex-row items-center justify-between w-full h-auto'
      >

        <Text
          className='text-2xl font-poppins-semibold text-dark'
        >
          Transactions
        </Text>
        <TouchableOpacity
          className='p-1 '
        >
          <DynamicIcon
            size={24}
            name='Search'
            color={'#131415'}
            strokeWidth={1.5}
          />
        </TouchableOpacity>

      </View>

      {/* filter btns list */}
      <FlatList
        data={filterBtns}
        keyExtractor={(item) => item.toString()}
        renderItem={({ item }) => (
          <Pressable
            className={`p-1.5 pb-1 px-4 rounded-full shadow shadow-dark/20 ${selected_filter === item ? 'bg-lightBlue' : 'bg-gray/10'}`}
            onPress={() => set_selected_filter(item)}
          >
            <Text
              className={`font-poppins-regular ${selected_filter === item ? 'text-blue' : 'text-dark'}`}
            >
              {item}
            </Text>
          </Pressable>
        )}
        contentContainerClassName='flex flex-row items-center gap-2'
      />

      {/* Transactions cards */}
      <SectionList
        sections={sections}
        keyExtractor={(item, index) => `${item.id}-${item.expense_date}-${index}`}
        stickySectionHeadersEnabled={true} 
        renderSectionHeader={({ section: {title} }) => (
          <Text>
            {title}
          </Text>
        )}
        renderItem={({ item }) => (
          
        )}
      />


    </SafeWrapper>
  )
}

export default transactions